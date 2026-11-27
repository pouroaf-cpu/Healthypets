// One-time NZ flea, tick and worm treatment price check (28 November 2026).
// Data: data/flea-worm-prices-nz-2026-11.json (method: data/flea-worm-prices-nz-2026-11.md).
// This is a dated snapshot, never updated. Every interval and dose below is quoted from the
// product page linked in `intervalSource` / the dosing array, for a 20 kg dog or a 4 kg cat.
import data from "@/data/flea-worm-prices-nz-2026-11.json";

type Raw = {
  retailer: string; product_url: string; product_name: string; species: "dog" | "cat";
  weight_band: string; pack_size: string; regular_price_nzd: number | null; sale_price_nzd: number | null;
  price_nzd: number; in_stock: string; checked: string;
};
const RAW = data as unknown as { meta: { checked: string; retailers_tried: { name: string; url: string; status: string; note?: string }[] }; rows: Raw[] };

export const PRICE_META = { checked: RAW.meta.checked, retailersTried: RAW.meta.retailers_tried };

// Label interval per product, in days of cover per dose, with the page wording it comes from.
type Label = { brand: string; kind: "flea" | "wormer"; covers: string; days: number | null; interval: string; source: string };
const MONTH = 30.44;
const PD = "https://petdirect.co.nz/p/";
const AN = "https://www.animates.co.nz/";
const LABELS: { match: RegExp; label: Label }[] = [
  { match: /bravecto plus/i, label: { brand: "Bravecto Plus", kind: "flea", covers: "Fleas, ticks, ear mites, roundworm", days: 3 * MONTH, interval: "Every 3 months", source: `${AN}bravecto-plus-spot-on-flea-treatment-for-cats-2pct8-6pct25kg-blue.html` } },
  { match: /bravecto chewable/i, label: { brand: "Bravecto chew", kind: "flea", covers: "Fleas, ticks", days: 84, interval: "Every 12 weeks", source: `${AN}bravecto-chewable-tablet-flea-treatment-for-medium-dogs-10-to-20kg-1-pack.html` } },
  { match: /bravecto f&t/i, label: { brand: "Bravecto chew", kind: "flea", covers: "Fleas, ticks", days: 3 * MONTH, interval: "Every 3 months", source: `${PD}bravecto-flea-tick-chewable-treatment-for-dogs/` } },
  { match: /nexgard spectra/i, label: { brand: "NexGard Spectra", kind: "flea", covers: "Fleas, ticks, mites, roundworm, hookworm, whipworm; prevents flea tapeworm", days: MONTH, interval: "Monthly", source: `${AN}nexgard-spectra-flea-tick-worm-chewable-treatment-151-30kg-1-pack.html` } },
  { match: /nexgard/i, label: { brand: "NexGard", kind: "flea", covers: "Fleas, ticks", days: MONTH, interval: "Monthly", source: `${AN}nexgard-chewable-tablet-flea-tick-treatment-for-med-dogs-10-25kg-1-pack.html` } },
  { match: /advocate.*cats/i, label: { brand: "Advocate", kind: "flea", covers: "Fleas, mites, some worms (not tapeworm)", days: MONTH, interval: "Monthly", source: `${PD}advocate-cat-4kg/` } },
  { match: /advocate/i, label: { brand: "Advocate", kind: "flea", covers: "Fleas, some worms (not tapeworm)", days: MONTH, interval: "Monthly", source: `${PD}advocate-dog-10-25kg/` } },
  { match: /advantage.*cats/i, label: { brand: "Advantage", kind: "flea", covers: "Fleas, lice", days: MONTH, interval: "Monthly", source: `${PD}advantage-cat-4-8kg/` } },
  { match: /advantage/i, label: { brand: "Advantage", kind: "flea", covers: "Fleas, lice", days: MONTH, interval: "Monthly", source: `${PD}advantage-dog-10-25kg/` } },
  { match: /frontline.*cats/i, label: { brand: "Frontline Plus", kind: "flea", covers: "Fleas, ticks, lice", days: MONTH, interval: "Monthly", source: `${PD}frontline-plus-cat/` } },
  { match: /frontline/i, label: { brand: "Frontline Plus", kind: "flea", covers: "Fleas, ticks, lice", days: MONTH, interval: "Monthly", source: `${AN}frontline-plus-flea-treatment-for-dogs-10-20kg-3-pack.html` } },
  { match: /revolution plus/i, label: { brand: "Revolution Plus", kind: "flea", covers: "Fleas, ticks, some worms (not tapeworm)", days: 35, interval: "Every 5 weeks", source: `${PD}revolution-plus-cat/` } },
  { match: /revolution/i, label: { brand: "Revolution", kind: "flea", covers: "Fleas, mites, lice, roundworm", days: MONTH, interval: "Monthly", source: `${PD}revolution-dog/` } },
  { match: /simparica trio/i, label: { brand: "Simparica Trio", kind: "flea", covers: "Fleas, ticks, roundworm, hookworm (not tapeworm)", days: MONTH, interval: "Monthly", source: `${PD}simparica-trio-flea-treatment/` } },
  { match: /simparica/i, label: { brand: "Simparica", kind: "flea", covers: "Fleas, ticks, mites", days: 35, interval: "Every 5 weeks", source: `${PD}simparica-chewable-dog/` } },
  { match: /milbemax/i, label: { brand: "Milbemax", kind: "wormer", covers: "Roundworm, hookworm, whipworm, tapeworm", days: 3 * MONTH, interval: "Every 3 months (adult dogs)", source: `${PD}milbemax-wormer-for-dogs/` } },
  { match: /drontal/i, label: { brand: "Drontal", kind: "wormer", covers: "Allwormer", days: 3 * MONTH, interval: "Every 3 months (adult dogs)", source: `${PD}drontal-tasty-bone-allwormer-for-dogs/` } },
  { match: /endogard/i, label: { brand: "Endogard", kind: "wormer", covers: "Allwormer", days: 3 * MONTH, interval: "Every 3 months (adult dogs)", source: `${PD}endogard-allwormer-for-cats-dogs/` } },
];

// Tablets needed for one dose for a 20 kg dog, from the label table on the cited page. null = not stated.
const WORMER_DOSE: { match: RegExp; tablets: number | null; basis: string; source: string }[] = [
  { match: /milbemax worming tablets for dogs - over 5kg/i, tablets: 1, basis: "5–25 kg: 1 tablet", source: `${PD}milbemax-wormer-for-dogs/` },
  { match: /drontal.*35kg/i, tablets: 1, basis: "20–35 kg: 1 tablet", source: `${PD}drontal-tasty-bone-allwormer-for-dogs/` },
  { match: /drontal.*10kg/i, tablets: 2, basis: "15–20 kg: 2 tablets", source: `${PD}drontal-tasty-bone-allwormer-for-dogs/` },
];

export type PriceRow = {
  id: string; retailer: string; url: string; name: string; brand: string; species: "dog" | "cat";
  kind: "flea" | "wormer"; band: string; doses: number | null; price: number; regular: number | null;
  inStock: boolean; covers: string; interval: string; intervalSource: string;
  perDose: number | null; perMonth: number | null; perMonthRegular: number | null;
  tabletsPerDose: number | null; doseBasis: string; doseSource: string; perWormDose: number | null;
};

const r2 = (n: number) => Math.round(n * 100) / 100;

export function priceRows(): PriceRow[] {
  return RAW.rows.map((r, i) => {
    const l = LABELS.find((x) => x.match.test(r.product_name))?.label;
    if (!l) throw new Error(`No label interval for ${r.product_name}`);
    const m = /(\d+)\s*pack/i.exec(r.pack_size);
    const doses = m ? Number(m[1]) : null; // "2 pack" read as 2 doses/tablets; "not stated" stays null
    const perDose = doses ? r.price_nzd / doses : null;
    const months = l.days ? l.days / MONTH : null;
    const wd = l.kind === "wormer" ? WORMER_DOSE.find((x) => x.match.test(r.product_name)) : undefined;
    return {
      id: `${r.retailer}-${i}`, retailer: r.retailer, url: r.product_url, name: r.product_name, brand: l.brand,
      species: r.species, kind: l.kind, band: r.weight_band, doses, price: r.price_nzd,
      regular: r.regular_price_nzd && r.regular_price_nzd > r.price_nzd ? r.regular_price_nzd : null,
      inStock: /^InStock/i.test(r.in_stock), covers: l.covers, interval: l.interval, intervalSource: l.source,
      perDose: perDose != null ? r2(perDose) : null,
      perMonth: perDose != null && months && l.kind === "flea" ? r2(perDose / months) : null,
      perMonthRegular: doses && months && l.kind === "flea" && r.regular_price_nzd && r.regular_price_nzd > r.price_nzd ? r2(r.regular_price_nzd / doses / months) : null,
      tabletsPerDose: wd?.tablets ?? null, doseBasis: wd?.basis ?? "Dose for 20 kg not stated on the page",
      doseSource: wd?.source ?? l.source,
      perWormDose: wd?.tablets && doses ? r2((r.price_nzd / doses) * wd.tablets) : null,
    };
  });
}

const median = (xs: number[]) => {
  const s = [...xs].sort((a, b) => a - b);
  const h = Math.floor(s.length / 2);
  return s.length % 2 ? s[h] : r2((s[h - 1] + s[h]) / 2);
};

export function priceStats(rows: PriceRow[]) {
  const flea = (sp: "dog" | "cat") => rows.filter((r) => r.kind === "flea" && r.species === sp && r.perMonth != null).sort((a, b) => a.perMonth! - b.perMonth!);
  const dog = flea("dog"), cat = flea("cat");
  const inStock = (xs: PriceRow[]) => xs.filter((r) => r.inStock);
  const wormers = rows.filter((r) => r.kind === "wormer").sort((a, b) => (a.perWormDose ?? 1e9) - (b.perWormDose ?? 1e9));
  const ranked = wormers.filter((r) => r.perWormDose != null);
  // Single packs vs multi-packs of the same product at the same retailer.
  const packSavings = rows.filter((r) => r.doses && r.doses > 1 && r.perDose != null).flatMap((multi) => {
    const single = rows.find((s) => s.retailer === multi.retailer && s.brand === multi.brand && s.species === multi.species && s.band === multi.band && s.doses === 1);
    return single?.perDose ? [{ brand: multi.brand, retailer: multi.retailer, single: single.perDose, multi: multi.perDose!, doses: multi.doses!, pct: Math.round((1 - multi.perDose! / single.perDose) * 100) }] : [];
  });
  const cheapDog = inStock(dog)[0], cheapWorm = inStock(ranked)[0];
  return {
    rows: rows.length,
    retailers: [...new Set(rows.map((r) => r.retailer))],
    dog, cat, ranked, wormers, packSavings,
    dogMedian: median(dog.map((r) => r.perMonth!)), catMedian: median(cat.map((r) => r.perMonth!)),
    cheapDog, cheapCat: inStock(cat)[0], dearDog: dog[dog.length - 1], dearCat: cat[cat.length - 1],
    cheapWorm,
    yearDog: cheapDog && cheapWorm ? r2(cheapDog.perMonth! * 12 + cheapWorm.perWormDose! * 4) : null,
    animatesSale: rows.filter((r) => r.retailer === "Animates" && r.regular).length,
    animatesRows: rows.filter((r) => r.retailer === "Animates").length,
  };
}

export const money = (n: number | null | undefined) => (n == null ? "—" : `$${n.toFixed(2)}`);
