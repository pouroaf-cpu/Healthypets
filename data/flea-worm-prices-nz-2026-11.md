# NZ flea, tick and worm prices: method note (checked 2026-11-28)

## Scope
- One-time snapshot. Prices in NZD.
- Weight bands: a 20 kg dog and a 4 kg cat.
- Only prices from retailer product pages loaded on 2026-11-28 are recorded. No search snippets, blogs, or memory.
- Each row has a verbatim `evidence` snippet (200 characters or fewer) taken from the saved page HTML. The build script checked that the snippet contains the recorded price.

## Retailers
- Animates (ok): 12 rows. Sitemap used to locate product pages. Prices from the visible `finalPrice` and `oldPrice` fields. Stock from schema.org `InStock`.
- PetDirect (ok): 19 rows. Current price from JSON-LD offers. Regular (RRP) price is shown only for the default variant, so `regular_price_nzd` is left null for PetDirect rows.
- PetDepot (blocked): HTTP 429 on product pages. Not pursued.
- Chemist Warehouse, Farmlands (no products): search results are JavaScript-rendered; no product links in static HTML.
- Woolworths (no products): search returned 404.
- VetPost (no products): homepage loaded, search returned 404, product list not checked.
- Petstock, pet.co.nz (blocked): reported as blocking; not tried.

## Doubtful or excluded
- Animates "Simparica Flea Treatment for Dogs 10-20kg - Blue 3 Pack": the page title reads "Silberhorn Flea and Tick Protection for Dogs". Excluded as a likely mismatch.
- Animates Advocate and Advantage cat "over 4kg": does not clearly cover exactly 4 kg. Dropped. PetDirect cat rows used instead.
- Animates Revolution Plus cat: band 1.25-2.5 kg does not cover 4 kg. Not recorded.
- Not found on the loaded sites: Credelio (dog and cat), Popantel, Paragard, NexGard Combo (cat).
- Milbemax 2 pack and Drontal 2 pack (PetDirect, Animates): tablet counts not on the page. Pack-level prices only.
- Endogard 3 pack: the 20 kg tablet count is not stated, recorded as "dose not stated".
- Frontline Plus cat (Animates): no weight band on the page. PetDirect says "up to 10 kg".
- Milbemax large dogs (Animates): no kg band on the page.
- Bravecto F&T chew (PetDirect): pack size not stated.

## Dosing
- Intervals and tablet counts come from the product pages cited in the `dosing` array.
- Milbemax and Drontal tablet counts per 20 kg dose are read from label text on PetDirect pages.
- Endogard tablet count for 20 kg is not stated on the page.
