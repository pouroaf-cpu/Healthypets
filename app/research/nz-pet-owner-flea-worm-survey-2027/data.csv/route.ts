import { RESULTS_MIN } from "@/lib/survey";
import { surveyRows } from "@/lib/survey-results";

// Anonymous survey answers as CSV (answer codes plus date). Not served until the results are
// public on the page, then rebuilt at most hourly.
export const revalidate = 3600;

export async function GET() {
  const rows = await surveyRows();
  if (!rows || rows.length < RESULTS_MIN) return new Response("Not published yet.\n", { status: 404 });
  const head = ["answered_on", "source", "pets", "flea_freq", "worm_freq", "combined", "buy_where", "spend_year", "region"] as const;
  const lines = rows.map((r) => head.map((k) => String(r[k] ?? "")).join(","));
  return new Response([head.join(","), ...lines].join("\n") + "\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="nz-pet-owner-flea-worm-survey-2027.csv"',
    },
  });
}
