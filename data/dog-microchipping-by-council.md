# Dog microchipping by council (NZ)

Checked: 2026-11-28. Data file: `data/dog-microchipping-by-council.json`.

## Method

- Scope: all 67 territorial authorities, using the slugs and names in `data/dog-registration-fees.json`.
- Sources: council pages, fees PDFs and bylaws only. Where a council page returned HTTP 403, a search-result snippet was used and the row says so in `note`.
- Fees are NZD incl GST. Blank means nothing was stated.
- Impound-only chip fees are not recorded as standalone fees (Kapiti, Tararua, Thames-Coromandel, Upper Hutt, South Wairarapa, Horowhenua, New Plymouth).
- No code was changed.

## National rule (Dog Control Act 1996)

- s 36A(1): dogs classified dangerous (s 31, from 1 Dec 2003), menacing (ss 33A/33C, from 1 Dec 2003), or registered for the first time from 1 July 2006 must be microchipped.
- s 36A(2A): registered working dogs are exempt.
- s 36A(3): owner makes the dog available for verification, or gives the council a vet certificate.
- s 36A(5): deadline is 2 months after classification or registration.
- s 36A(6): offence, fine up to $3,000. Infringement $300 (Schedule 1).
- s 69A: impounded registered dogs must be chipped before release.
- s 35A: national dog control information database. The Act does not use the name "National Dog Database".

Source: https://www.legislation.govt.nz/act/public/1996/0013/latest/DLM375978.html (fetched by curl on 2026-11-28; WebFetch was refused).

## Results

- Councils in file: 67.
- Council offers chipping: 24 for general owners. South Wairarapa chips impounded dogs only. 4 say no (Central Otago, Gore, Mackenzie, Wairoa). 38 not stated.
- Free with registration: 4 (Christchurch, Selwyn, Southland, Timaru).
- Standalone chip fee: 27 councils. Min $20, median $35, max $100.
- Extra local rules: none recorded. Waimate's bylaw restates national law, so it is not recorded as an extra rule.

## Unverified or conflicting

- Buller: $20 (2026/27 fees PDF via search, and 2025/26) vs $40 (council microchip page, undated).
- Gisborne $20: search summary only, likely out of date.
- Taupō $30 (2024/25) and Waipā $30 (2024/25): older years.
- Kaikōura $60: 2025/26 schedule; 2026/27 not confirmed.
- Hastings $52 (2026/27) vs $51 (prior file).
- Kaipara $42, Far North $36 (2025/26), Hauraki $35, Dunedin $48, Lower Hutt $46, Otorohanga $36, Porirua $64, Hamilton: taken from search summaries or pages that could not be fully read.
- Timaru: free clinic is from a 2025 newsletter; the 2026/27 fee schedule is a draft.
- Matamata-Piako $76: 2025/26 notice, not 2026/27.
- Opotiki $25, Waimakariri $25, Waitomo $36, Whanganui $32, Tauranga $34: standalone fee, but it is not clear whether the council or a vet does the chipping.
- Christchurch free: page undated; the free service depends on funding.
- Western Bay $35: search excerpt; year not stated.

## Councils with no usable value

- Not read (HTTP 403 or unreadable PDF): Carterton, Clutha, Grey, Hurunui, Invercargill, Kawerau, Marlborough, Masterton, Nelson, Stratford, Tasman, Wellington, Central Otago (search only), Gore (search only), Mackenzie (search only).
- Not fetched: Queenstown-Lakes. The microchipping page sits behind a bot-protection CAPTCHA. It was not bypassed.
- Read, no chip fee or statement: Central Hawke's Bay, Chatham Islands, Hamilton, Napier (partial), Rangitīkei, Waikato District, Waitaki, Whakatāne, Whangārei, Westland (partial).
- Manawatū: 2026/27 fees PDF found, microchip line not read.
- Impound-only or not standalone: Horowhenua, Kāpiti, Tararua, Thames-Coromandel, Upper Hutt, South Wairarapa, New Plymouth.
