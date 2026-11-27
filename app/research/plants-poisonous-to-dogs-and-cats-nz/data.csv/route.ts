import { PLANT_META, plantRows } from "@/lib/toxic-plants";

// The plant dataset as CSV: the Dataset `distribution` on the page.
export const dynamic = "force-static";

const cell = (v: unknown): string => {
  const s = v == null ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function GET() {
  const head = [
    "checked", "common_name", "scientific_name", "where_found", "dogs", "cats", "verdict_source", "toxic_principle", "clinical_signs",
    "massey_species_affected", "massey_nz_distribution", "massey_pet_quote", "sources_disagree", "nz_evidence",
    "aspca_url", "massey_url", "nz_source_url",
  ];
  const lines = plantRows().map((r) => [
    PLANT_META.checked, r.common_name, r.scientific_name, r.group, r.dogs, r.cats, r.verdict_source, r.toxic_principle, r.signs,
    r.massey_species_affected, r.massey_distribution, r.massey_pet_note, r.conflict_note, r.nz_source_url ? r.nz_evidence : "",
    r.aspca_url, r.massey_url, r.nz_source_url,
  ].map(cell).join(","));
  return new Response([head.join(","), ...lines].join("\n") + "\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="nz-plants-poisonous-to-dogs-and-cats-2026-11-28.csv"',
    },
  });
}
