// Plants poisonous to dogs and cats in New Zealand: a one-time cited dataset (28 November 2026).
// Data: data/toxic-plants-nz.json (method: data/toxic-plants-nz.md). Every field is copied from a
// source page we loaded that day: ASPCA plant pages for the dog and cat verdicts, Massey University's
// NZ poisonous plants guide for NZ cases and distribution, and NZPCN or NZ retailer pages for NZ presence.
import data from "@/data/toxic-plants-nz.json";

export type Verdict = "toxic" | "non-toxic" | "not stated";
export type PlantGroup = "Garden" | "Houseplant" | "Food garden" | "Weed or wild" | "NZ native";

export type PlantRow = {
  slug: string; common_name: string; group: PlantGroup; scientific_name: string;
  dogs: Verdict; cats: Verdict; verdict_source: string;
  toxic_principle: string; signs: string; aspca_url: string;
  massey_url: string; massey_species_affected: string; massey_distribution: string; massey_pet_note: string;
  conflict_note: string; nz_evidence: string; nz_source_url: string;
};

const RAW = data as unknown as { meta: { checked: string; rows: number }; plants: PlantRow[] };

export const PLANT_META = RAW.meta;
export const PLANT_GROUPS: PlantGroup[] = ["Garden", "Houseplant", "Food garden", "Weed or wild", "NZ native"];
export const ANIMAL_HELPLINE = { phone: "0800 869 738", url: "https://www.poisons.co.nz/animal-helpline/" };

export function plantRows(): PlantRow[] {
  return [...RAW.plants].sort((a, b) => a.common_name.localeCompare(b.common_name));
}

export function plantStats(rows: PlantRow[]) {
  const by = (f: (r: PlantRow) => boolean) => rows.filter(f);
  const toxicDog = by((r) => r.dogs === "toxic");
  const toxicCat = by((r) => r.cats === "toxic");
  const toxicEither = by((r) => r.dogs === "toxic" || r.cats === "toxic");
  const safeBoth = by((r) => r.dogs === "non-toxic" && r.cats === "non-toxic");
  const catOnly = by((r) => r.cats === "toxic" && r.dogs === "non-toxic");
  const group = (g: PlantGroup) => {
    const all = by((r) => r.group === g);
    return { all, toxic: all.filter((r) => r.dogs === "toxic" || r.cats === "toxic"), safe: all.filter((r) => r.dogs === "non-toxic" && r.cats === "non-toxic") };
  };
  const named = (slugs: string[]) => slugs.map((s) => rows.find((r) => r.slug === s)).filter((r): r is PlantRow => !!r);
  return {
    rows: rows.length,
    toxicDog: toxicDog.length, toxicCat: toxicCat.length, toxicEither: toxicEither.length,
    safeBoth, catOnly,
    nzSourced: by((r) => !!r.nz_source_url).length,
    massey: by((r) => !!r.massey_url).length,
    aspca: by((r) => !!r.aspca_url).length,
    houseplants: group("Houseplant"), food: group("Food garden"), natives: group("NZ native").all,
    fruitTrees: named(["apple", "apricot", "peach", "plum", "cherry", "lemon", "orange", "lime", "grapefruit"]),
    alliums: named(["onion", "garlic", "chives", "leek"]),
    nzDogCases: named(["brunfelsia", "karaka", "laburnum", "wandering-willie"]),
    conflicts: by((r) => !!r.conflict_note),
  };
}

export const VERDICT_LABEL: Record<Verdict, string> = { toxic: "Toxic", "non-toxic": "Non-toxic", "not stated": "Not stated" };
