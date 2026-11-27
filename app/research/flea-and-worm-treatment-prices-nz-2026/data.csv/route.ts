import { priceRows } from "@/lib/flea-worm-prices";

// The price snapshot as CSV: the Dataset `distribution` on the page.
export const dynamic = "force-static";

const cell = (v: unknown): string => {
  const s = v == null ? "" : String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

export function GET() {
  const head = [
    "checked", "retailer", "product", "brand", "species", "type", "weight_band", "doses_in_pack", "price_nzd", "regular_price_nzd",
    "in_stock", "label_interval", "cost_per_month_nzd", "cost_per_month_full_price_nzd", "price_per_dose_or_tablet_nzd",
    "wormer_dose_20kg", "cost_per_20kg_worming_dose_nzd", "covers_per_page", "product_url", "interval_source_url",
  ];
  const lines = priceRows().map((r) => [
    "2026-11-28", r.retailer, r.name, r.brand, r.species, r.kind, r.band, r.doses, r.price.toFixed(2), r.regular?.toFixed(2),
    r.inStock ? "yes" : "no", r.interval, r.perMonth?.toFixed(2), r.perMonthRegular?.toFixed(2), r.perDose?.toFixed(2),
    r.kind === "wormer" ? r.doseBasis : "", r.perWormDose?.toFixed(2), r.covers, r.url, r.intervalSource,
  ].map(cell).join(","));
  return new Response([head.join(","), ...lines].join("\n") + "\n", {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="nz-flea-worm-treatment-prices-2026-11-28.csv"',
    },
  });
}
