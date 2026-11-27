import { chipRows } from "@/lib/microchip";

// Council microchipping table as CSV: the Dataset `distribution` on the tool page.
export const dynamic = "force-static";

const cell = (v: unknown): string => {
  const s = v == null ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function GET() {
  const head = ["council", "council_chips_dogs", "council_fee_nzd", "free_for_registered_dogs", "fee_year", "basis", "source_url"];
  const lines = chipRows().map((r) => [r.name, r.offers, r.fee, r.free ? "yes" : "", r.year, r.basis, r.sourceUrl].map(cell).join(","));
  return new Response([head.join(","), ...lines].join("\n") + "\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="nz-dog-microchipping-by-council.csv"',
    },
  });
}
