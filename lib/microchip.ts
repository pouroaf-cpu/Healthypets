// Dog microchipping: the national rule (Dog Control Act 1996) and what each council offers.
// Data: data/dog-microchipping-by-council.json (method: data/dog-microchipping-by-council.md).
// Display fields are derived here so every row says how sure we are.
import data from "@/data/dog-microchipping-by-council.json";

type RawCouncil = {
  slug: string;
  name: string;
  chips_at_council: string;
  council_chip_fee_nzd: number | string;
  free_with_registration: string;
  extra_local_rule: string;
  source_url: string;
  year: string;
  checked: string;
  note: string;
};

export type ChipRow = {
  slug: string;
  name: string;
  offers: "Yes" | "No" | "Impounded dogs only" | "Not stated";
  fee: number | null; // standalone council chip fee, NZD incl GST
  free: boolean; // free for registered dogs
  year: string; // fee year, "" if not stated
  basis: "Council page" | "Council document (search excerpt)" | "Not found";
  sourceUrl: string;
};

const RAW = data as unknown as { meta: { checked: string; nationalRule: Record<string, unknown> }; councils: RawCouncil[] };

export const MICROCHIP_META = RAW.meta;

const EXCERPT = /snippet|search (summary|result|excerpt)|via search|from search|seen in search|search-result/i;
const OLD_YEARS = /^(2024\/25|2023\/24)$/;

export function chipRows(): ChipRow[] {
  return RAW.councils
    .map((c): ChipRow => {
      const excerpt = EXCERPT.test(c.note || "");
      const rawFee = typeof c.council_chip_fee_nzd === "number" ? c.council_chip_fee_nzd : null;
      const free = c.free_with_registration === "yes" || c.council_chip_fee_nzd === "free";
      // Drop a fee we can't date or that conflicts between council sources: blank beats wrong.
      const conflict = /sources conflict/i.test(c.note || "");
      const undatedExcerpt = excerpt && !c.year;
      const fee = rawFee != null && !conflict && !undatedExcerpt && !OLD_YEARS.test(c.year) ? rawFee : null;
      const offers: ChipRow["offers"] =
        c.chips_at_council === "yes" ? "Yes"
          : c.chips_at_council === "no" ? "No"
            : /impound/i.test(c.chips_at_council) ? "Impounded dogs only"
              : "Not stated";
      const hasInfo = offers !== "Not stated" || fee != null || free;
      return {
        slug: c.slug,
        name: c.name,
        offers,
        fee,
        free,
        year: fee != null || free ? c.year : "",
        basis: !hasInfo ? "Not found" : excerpt ? "Council document (search excerpt)" : "Council page",
        sourceUrl: c.source_url,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function chipStats(rows = chipRows()) {
  const fees = rows.map((r) => r.fee).filter((f): f is number => f != null).sort((a, b) => a - b);
  const median = fees.length ? (fees.length % 2 ? fees[(fees.length - 1) / 2] : (fees[fees.length / 2 - 1] + fees[fees.length / 2]) / 2) : null;
  return {
    councils: rows.length,
    offer: rows.filter((r) => r.offers === "Yes").length,
    free: rows.filter((r) => r.free),
    withFee: fees.length,
    min: fees[0] ?? null,
    max: fees[fees.length - 1] ?? null,
    median,
    notFound: rows.filter((r) => r.basis === "Not found").length,
    minRow: rows.find((r) => r.fee === fees[0]),
    maxRow: rows.find((r) => r.fee === fees[fees.length - 1]),
  };
}
