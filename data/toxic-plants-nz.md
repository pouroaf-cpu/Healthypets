# Plants poisonous to dogs and cats in NZ: method and sources

Checked 2026-11-28. Dataset: `data/toxic-plants-nz.json` (114 rows). Page: `/research/plants-poisonous-to-dogs-and-cats-nz`, CSV at `/research/plants-poisonous-to-dogs-and-cats-nz/data.csv` (CC BY 4.0).

This is a one-time, dated check. It is not refreshed.

## Fields

- `dogs`, `cats`: `toxic`, `non-toxic` or `not stated`, as the source page says. `verdict_source` is `ASPCA` or `Massey`.
- `toxic_principle`, `signs`: copied by script from the ASPCA page (ASPCA rows) or Massey page (Massey rows). Footer text ("If you suspect…", photo credits) is cut. Blank for non-toxic plants.
- `massey_species_affected`, `massey_distribution`: first sentences of those Massey fields, word for word.
- `massey_pet_note`: one sentence about dogs or cats, word for word from the Massey page. The build script checks each one is on the fetched page.
- `conflict_note`: where two sources disagree.
- `nz_evidence`, `nz_source_url`: the page showing the plant grows or is sold in NZ. Order of preference: Massey page, NZPCN flora record, NZ retailer page (Oderings houseplant guide, Bunnings NZ). The script checks each NZPCN or retailer page loads and names the plant (or genus). "Not checked" means no NZ page matched; it is not a claim the plant is absent.
- `group`: our own grouping (Garden, Houseplant, Food garden, Weed or wild, NZ native).

## Sources

- ASPCA plant pages: `https://www.aspca.org/pet-care/aspca-poison-control/toxic-and-non-toxic-plants/<slug>` (103 rows).
- Massey University, Poisonous Plants of New Zealand: `https://poisonousplants.massey.ac.nz/` (38 rows matched). The site says it covers most of the common poisonous plants in NZ.
- NZ Plant Conservation Network flora records: `https://www.nzpcn.org.nz/flora/species/<genus-species>/`.
- Oderings pet-safe houseplants page; Bunnings NZ palms page.
- Emergency advice on the page follows the National Poisons Centre: pets go to a vet or the NZ Animal Poisons Helpline, 0800 869 738 (charges apply), `https://www.poisons.co.nz/animal-helpline/`.

## Choices and caveats

- Plants were chosen because they are common in NZ gardens, homes or wild places, so the share that is toxic is not a share of all plants.
- Massey-only rows (avocado, cotoneaster, laburnum, tradescantia, scarlet pimpernel, pig's ear, perennial nettle, sweet pea, karaka, tutu, ongaonga): dogs `toxic` where the Massey page names dogs as affected. Cats `toxic` only for tutu, where Massey says early researchers fed it to dogs and cats and "rapid death ensued". Other cats are `not stated`.
- Avocado: Massey's listed clinical signs are for horses, so `signs` is blank.
- Sweet pea: Massey (Lathyrus odoratus) names dogs. ASPCA's "sweet pea" page is Lathyrus latifolius (everlasting pea) and lists it as non-toxic to dogs and cats. Kept with `conflict_note`; the everlasting pea row was dropped.
- Genus-level matches: ASPCA lily (Lilium species) vs NZPCN Lilium formosanum; ASPCA mint (Mentha sp.) vs NZPCN Mentha suaveolens; ASPCA rose vs NZPCN Rosa rubiginosa; ASPCA bottlebrush vs NZPCN Callistemon rigidus; ASPCA eucalyptus vs NZPCN Eucalyptus saligna. The table names the NZPCN species.
- Periwinkle: ASPCA entry is Vinca rosea (Madagascar periwinkle). NZPCN's Vinca major is a different plant, so no NZ source is used.
- Massey pages on livestock-only poisonings (e.g. ngaio, kowhai, macrocarpa, oak) were not added: the pages don't name dogs or cats and there is no ASPCA page.
