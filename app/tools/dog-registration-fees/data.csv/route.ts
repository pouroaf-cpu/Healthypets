import { META, councilFeeRows } from "@/lib/dog-reg-fees";

// The council fee table as a CSV download. It is the Dataset `distribution` in the tool page's
// JSON-LD. Built from the same JSON as the page at build time, so it never drifts from it.
export const dynamic = "force-static";

function cell(v: string | number | null): string {
  if (v === null) return "";
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

export function GET() {
  const head = [
    "council",
    "council_type",
    "registration_year",
    "due_date",
    "standard_entire_fee_nzd",
    "desexed_fee_nzd",
    "working_dog_fee_nzd",
    "responsible_owner_fee_nzd",
    "source_url",
  ];
  const lines = councilFeeRows().map((r) =>
    [r.name, r.typeLabel, r.year, r.dueDate, r.entire, r.desexed, r.working, r.responsible, r.sourceUrl].map(cell).join(","),
  );
  const body = [head.join(","), ...lines].join("\n") + "\n";
  return new Response(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="nz-dog-registration-fees-${META.year.replace("/", "-")}.csv"`,
    },
  });
}
