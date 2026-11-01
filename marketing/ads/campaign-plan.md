Status: live (since 2026-10-10)
Version: v2
Copy: ads-v2

# Google Ads campaign plan v2 — Salvador Trip Concierge

## Settings

| Setting | Value |
|---|---|
| Campaign name | TKS – Search – EN – v1 |
| Type / goal | Search, goal "Leads" |
| Networks | Google Search only — untick Search Partners and Display Network |
| Locations | Brazil, location option **"Presence or interest"** |
| Languages | English only |
| Budget | R$ 33,00/day (≤ R$ 1.000/month) |
| Bidding | Maximize Clicks, max CPC limit R$ 6,00 → Maximize Conversions after 15–30 conversions |
| Ad schedule | All days and hours (review after 4 weeks) |
| Auto-apply recommendations | Off (all items) |
| Final URL expansion | Off |
| Automatically created assets | Off |
| Campaign goals | **Only "Submit lead form" (TKS Lead)**. Never add the "Purchase" goal — "TKS Sale" is a primary action inside the non-default "Purchase" goal (Google locked the secondary option), so it stays out of bidding only while that goal is not used by the campaign |
| Primary conversion | "TKS Lead" = GA4 key event `generate_lead` imported into Google Ads (no Ads tag on the page; `adsId`/`adsConversion` stay empty) |
| Final URL | `https://plan.toknowsalvador.com/` |
| Final URL suffix (campaign level) | `utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}&utm_content={adgroupid}` — no tracking template (a `{lpurl}?…` template breaks URLs that already have `?audience=`) |

## Ad groups

Final URL for all: `https://plan.toknowsalvador.com/`. Ads: the matching block in `marketing/copy/ads-v2.md`.

### 1. Trip planner — live from day 1
- "salvador trip planner"
- "plan trip to salvador"
- "salvador brazil travel agent"
- "salvador travel concierge"
- "salvador trip concierge"
- [salvador bahia itinerary]
- [salvador brazil itinerary]

### 2. Things to do — live from day 1 (lower intent: watch lead quality)
- "things to do in salvador brazil"
- "things to do in salvador bahia"
- "salvador bahia tours"
- "salvador bahia guide"
- [salvador brazil what to do]

### 3. Tours & transfers — created **paused**; enable only if groups 1–2 don't spend the daily budget after week 2
- "salvador airport transfer"
- "salvador bahia day trips"
- "day trip from salvador brazil"
- "where to stay in salvador brazil"

### 4. Family & group trips — live from day 1
Priority audience: per-person pricing makes groups of 3+ profitable (see brief, unit economics).
- "salvador brazil family vacation"
- "family trip to salvador brazil"
- "family vacation salvador bahia"
- "salvador bahia with kids"
- "salvador with kids"
- "salvador group tour"
- "group trip to salvador brazil"
- "salvador bahia group travel"

Ad group **Final URL suffix** (overrides the campaign one, so it repeats the UTMs): `utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}&utm_content={adgroupid}&audience=family` — the page then shows the family/group subtitle.

### Audience observation (campaign level)
Audiences, keywords and content → Demographics → **Parental status: Parents** → **Observation** (no targeting). After ≥ 300 clicks, compare CVR and lead size; only then consider a bid adjustment.

## Negatives

Campaign-level list "TKS negatives", broad match, from day 1:

- **Other Salvadors:** el salvador, san salvador, salvadoran, bukele, santa ana, san miguel, el tunco, salvador dali, dali, salvador sobral
- **Low intent:** free, jobs, job, salary, work, map, maps, weather, flight, flights, cheap flights, airline, pdf, wikipedia, history of, crime, news, portuguese, translation, real estate, apartment for sale, university, bahia fc
- **Portuguese searches** (added 2026-10-11): em, fazer, hoje, pontos, passeio, passeios, roteiro, praias — Portuguese-only words, so Spanish searches still match
- **Portuguese searches, round 2** (added 2026-10-17): ponto, turístico, turistico, turísticos, turisticos, coisas, dicas, conhecer, onde, melhor, melhores, atrações, atracoes, excursão, excursao, ônibus, onibus, crianças, criancas, noite, preço, preco, valor, feriado, amanhã, amanha, passear, sair, roteiros, museus, visite, receptivo, "bate e volta", "o que" — still Portuguese-only; `lugares`, `turismo`, `visitar`, `agencia` stay out (shared with Spanish) and `praia` stays out ("Praia do Forte" is one of our day trips)
- **Other agencies, ticketing and attractions we don't sell** (added 2026-10-17): anselmo, "marques turismo", cassi, shalom, "pinheiro turismo", "voyage turismo", "lider receptivo", "salvador da gente", alltour, civitatis, kabete, sympla, candlelight, "alexo belov", "fonte nova", zoo, bus — `bus` only matches the word itself, so "tours" and "tour" still match. Never add `to know salvador` (our brand)
- **Portuguese, Spanish, French/Italian searches, round 3** (added 2026-10-20 — team now excludes Spanish too, see decisions): turismo, lugares, agência, agencia, visitar, visitando, excursões, excursiones, hacer, conocer, que, donde, mejor, mejores, playa, playas, paseo, paseos, buceo, noche, faire, voir, cosa, fare, helicóptero, helicoptero, helicopter, "lonely planet" — `salvador de bahia`, `excursion`, `tour(s)` and `praia` stay out
- **Round 4** (added 2026-11-01): crianca, criança, atração, atracao, turística, turistica, famosa, famoso, "canoa havaiana"

Search terms review: every 2–3 days in weeks 1–3, then weekly (via `campaign-analyst`).

## Assets

- **Sitelinks:** How it works → `https://plan.toknowsalvador.com/#how` · What we handle → `#handle` · Questions → `#faq` · Get a free quote → `#plan`
- **Callouts:** Free custom quote · Reply on WhatsApp · Local team · English & Spanish · Airport pickup available
- **Structured snippet — "Service catalog"** (the English header list has no "Services"): Tours, Airport transfers, Hotels, Restaurants, Cultural shows

## Setup steps

1. Goals → Conversions: confirm "TKS Lead" (GA4 `generate_lead`) is Primary and no longer shows "Needs attention".
2. Tools → Shared library → Negative keyword lists → + → name "TKS negatives" → paste the list above → Save.
3. Campaigns → + New campaign → Objective **Leads** → Type **Search** → select the `generate_lead` goal → Continue.
4. Name: `TKS – Search – EN – v1`. Untick **Google Search Partners** and **Google Display Network**.
5. Locations → Enter another location → **Brazil**. Location options → **Presence or interest**.
6. Languages → remove all → add **English**.
7. Turn off **Final URL expansion** / **Automatically created assets** if offered.
8. Budget: **R$ 33,00** daily.
9. Bidding: **Clicks** → tick "Set a maximum cost per click bid limit" → **R$ 6,00**.
10. Campaign URL options → **Final URL suffix** → paste `utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}&utm_content={adgroupid}` → leave Tracking template empty → Save.
11. Ad group "Trip planner": paste its keywords exactly (with quotes/brackets) → RSA: final URL, the 12 headlines, 4 descriptions and 2 paths from `ads-v2.md`.
12. Ad group "Things to do": same with its block.
13. Ad group "Tours & transfers": same, then **pause** the ad group.
13b. Ad group "Family & group trips": keywords, RSA from `ads-v2.md`, then Ad group settings → Ad group URL options → **Final URL suffix** → `utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}&utm_content={adgroupid}&audience=family`.
13c. Audiences → Demographics → Parental status → Parents → **Observation**.
14. Campaign → Keywords → Negative keywords → apply list "TKS negatives".
15. Assets: add the sitelinks, callouts and structured snippet above at campaign level.
16. Recommendations → Auto-apply → turn every item **off**.
17. Publish. Ads go to review (usually < 1 business day).

## Expectations

R$ 1.000/month. CPC must be confirmed in Keyword Planner; plan around the middle row, not the first.

| CPC | Clicks/month | Leads at 5% | Leads at 10% |
|---|---|---|---|
| R$ 3 | ~333 | ~17 | ~33 |
| R$ 5 | ~200 | ~10 | ~20 |
| R$ 8 | ~125 | ~6 | ~13 |

At ~10 leads/month, the 15–30 conversions needed to switch bidding arrive in month 2–3.

## Change log

- 2026-10-07 — v1 drafted from ads-v1 — initial setup — no EXP
- 2026-10-07 — v2: Family & group trips ad group, parental-status observation, UTMs moved from tracking template to Final URL suffix — groups of 3+ are the profitable sales (brief unit economics); template broke `?audience=` URLs — no EXP (pre-launch)
- 2026-10-08 — Campaign created in Google Ads (account 472-265-1874), start date 2026-10-11, 4 ad groups (Tours & transfers paused), negatives list applied, sitelinks/callouts/snippet at campaign level, auto-apply off. Account-level call asset ((71) 99371-9791) removed — calls skip the form, lead tracking and the Ref. At launch Google marked all 5 phrase keywords of "Trip planner" as "Low search volume" (only the two exact "itinerary" keywords eligible); expect most traffic from Things to do and Family & group trips — no EXP
- 2026-10-10 — Start date moved from 2026-10-11 to 2026-10-10 (ads approved early); status "Eligible (learning)". Ads v4 live — no EXP
- 2026-10-11 — Negatives for Portuguese searches added to "TKS negatives" (em, fazer, hoje, pontos, passeio, passeios, roteiro, praias) — first 2 days: 5 of the 6 clicks with a visible search term came from Portuguese queries matched as close variants ("o que fazer em salvador hoje", "pontos turisticos salvador"…), ~R$ 15,75 of R$ 41,29; 13 clicks, CTR 3,96%, CPC R$ 3,18, all from Things to do; Family & group: 4 keywords eligible, 4 low search volume, 0 impressions — no EXP
- 2026-10-17 — Week-1 review (`marketing/reports/2026-10-17.md`: 98 clicks, R$ 264,01, 2 leads, all traffic from Things to do). Negatives round 2 (Portuguese + other agencies/attractions) added to "TKS negatives" (applied by the team the same day). `[salvador brazil what to do]` (R$ 86,29, 33 clicks) and `"salvador bahia guide"` (R$ 65,35, 23 clicks) hit the analyst's pause rule (> R$ 60, 0 leads) but are **kept until 2026-10-24**: with 2 leads in total, 1 vs 0 per keyword is noise; they carry ~57% of clicks and Trip planner / Family & group can't absorb the budget; part of their spend is Portuguese traffic the new negatives remove. On 2026-10-24: if still 0 leads, pause the costlier one and, if the budget stops being spent, enable Tours & transfers the following week (one change at a time) — no EXP
- 2026-10-20 — Mid-week check (`marketing/reports/2026-10-20.md`: 18–20/10, 38 clicks, R$ 93,06, 2 Ads conversions). Round-2 words stopped matching; Portuguese clicks still came through words shared with Spanish (6 of 16 visible clicks). Team decided to exclude Spanish too and applied round-3 negatives the same day — no EXP
- 2026-10-24 — Week-2 review (`marketing/reports/2026-10-24.md`: 10–23/10, 173 clicks, R$ 469,64, 5 leads, 4 from "salvador bahia tours"). `[salvador brazil what to do]` **paused** (R$ 144,84, 55 clicks, 0 leads — rule from 2026-10-17). `"salvador bahia guide"` (R$ 91,04, 0 leads) kept one more week — no EXP
- 2026-11-01 — Week-3 review (`marketing/reports/2026-11-01.md`: 24–31/10, 86 clicks, R$ 256,24, 0 leads; page step 2 is the bottleneck). Things to do RSA replaced with ads v5 (EXP-001 starts); "salvador bahia guide" paused (R$ 114,97, 41 clicks, 0 leads — rule from 2026-10-17); negatives round 4 added — EXP-001
