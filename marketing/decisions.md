# Decisions

Newest first. To reverse a decision, add a new entry citing the evidence.

## 2026-11-01 — Copy v11 approved
- `marketing/copy/landing-v11.md` approved: "By WhatsApp or email, within 24 hours." under the form title, a WhatsApp/Email choice in step 2 (WhatsApp preselected), email confirmation state, How it works and FAQ say "WhatsApp or email". The 24h wording stays for now (team asked whether to drop it; parked until the team confirms its real first-reply time). **Why:** EXP-002.

## 2026-11-01 — Quote by WhatsApp or email (EXP-002, planned)
- Team agreed to send quotes by email to visitors who prefer it. Step 2 of the form will let the visitor choose WhatsApp or email, and the form will say from step 1 how the quote arrives. **Why:** step 2 is the main leak (5 of 27 visitors who reached it submitted; 0 of 7 in 24–31/10), and in Clarity 4 visitors gave up when they saw they had to continue on WhatsApp. **Cost:** the team handles a second channel; email leads don't message us first, so the team needs a notification for them. **Supersedes in part:** "No email field" (2026-10-07) — email stays optional and only for those who choose it.

## 2026-10-24 — `form_start` no longer counts scroll touches
- `form_start` now fires on the first click, focus, change or key press inside the form, not on `pointerdown` (`plan/js/app.mjs`, `INTENT_EVENTS`; test in `tests/page.test.mjs`; tracking contract updated). Checked in headless Chromium as a Pixel 7: a swipe that starts on the form counted as `form_start` before the fix and does not after; tapping a month counts once. WebKit could not be run locally — Safari fires `click` when a label is tapped, which is the case the 2026-10-07 fix was about. **Why:** the form sits in the hero, so on phones a finger on it just to scroll counted as a form start; GA4 showed 86 of 132 paid users "starting" the form and only 20 reaching step 2, a drop that may be largely this artifact. No visible change, so not an EXP and it does not confound EXP-001. **Data note:** `form_start` before the deploy is inflated; compare step 1 only with data after it.

## 2026-10-24 — Ads v5 approved (EXP-001)
- `marketing/copy/ads-v5.md` approved by the team: only the Things to do block changes (tour first, rest as add-ons, no "free" quote headline, no informational "list" headlines, "Your Local Guide in Salvador" for the "salvador bahia guide" keyword). Goes live 2026-10-31, replacing the v4 Things to do ad (no v4/v5 rotation — Google would favor CTR, not lead quality, and split low volume). **Before go-live:** confirm Tripadvisor still shows 5.0. **Why:** see "Tour first, package as upsell" (same day) and EXP-001.

## 2026-10-24 — Tour first, package as upsell
- The quote on WhatsApp opens with the tour the traveler asked for, at a clear price, and offers transfers, day trips, shows and restaurants as add-ons; the full package is sold after the first "yes" (and during the trip). Ads keep "our guides + we arrange the rest", without price and without "private tours" alone; informational headlines ("Salvador Things to Do List", "What to Do in Salvador?") will be replaced. **Why:** 5 leads → 4 quotes → 0 sales, all 4 lost right after the quote; 4 of 5 leads came from "salvador bahia tours" and package/concierge keywords have almost no searches (34 impressions in 2 weeks). A 2-person tour leaves ~R$ 315 (brief) vs ~R$ 94 per lead, so the tour alone pays for the lead. **Order:** quote format first (no campaign change); ads v5 after 2026-10-31, 7 days after the keyword pause.

## 2026-10-20 — Spanish searches excluded too
- Negatives may now block Spanish (and French/Italian) searches, not only Portuguese ones; shared words like `turismo`, `lugares`, `agencia`, `visitar` go in as broad negatives. **Why:** team focus is travelers who pay in USD, EUR or GBP; Spanish searches brought 0 clicks in 10–20/10, and the shared words let Portuguese searches through (36% of visible cost on 18–20/10). **Supersedes:** the "Spanish searches still match" rule from 2026-10-11.

## 2026-10-17 — Pause rule waits one week for two keywords
- `[salvador brazil what to do]` and `"salvador bahia guide"` passed R$ 60 with 0 leads (analyst rule → pause) but stay live until the 2026-10-24 review; Portuguese and other-agency negatives go in first. **Why:** only 2 leads in total (98 clicks), so 1 lead vs 0 between keywords is noise; the two keywords carry ~57% of clicks and the other live groups barely serve ("Low search volume"), so pausing both would leave the budget unspent. **Next:** on 2026-10-24, if still 0 leads, pause the costlier one.

## 2026-10-11 — Clarity receives funnel events and campaign tags
- The four GA4 funnel events (`form_start`, `form_step_2`, `generate_lead`, `whatsapp_click`) are also sent to Clarity as custom events, and each visit gets tags `source`, `utm_term`, `utm_content`, `utm_campaign`, `gclid` (yes/no only), `audience`, plus `people` at step 2. No name, phone or `lead_id` goes to Clarity. **Why:** with ~100 sessions the analysis depends on watching the right recordings (started the form but did not finish, by ad group); without events Clarity could not filter them. No visible change on the page, so not an EXP.
- Same day: the end of the session (submit click, `generate_lead`, `whatsapp_click`) rarely reaches Clarity (confirmed in headless tests and in the team's phone test) — it uploads in batches with a growing delay (~5 s by the time of submit) and sends nothing on page exit, while the WhatsApp redirect leaves after 0.8 s. Team kept the redirect as is. **Why:** a longer wait before WhatsApp would cost leads to gain analytics. Leads are counted in GA4/the sheet; Clarity is for behaviour up to step 2.

## 2026-10-10 — "Our guides" instead of "we book" (copy v10, ads v4 draft)
- Tours, day trips and transfers are run by people working under the To Know Salvador name, so page and ads say our guides/team lead them; "booked" (which sounds like reselling someone else's tour) is replaced by "arranged" for partner services. New ad headlines in the 3 live groups: "Tours Led by Our Local Guides", "Planned & Arranged by Locals". **Why:** delivering the tours ourselves is the main difference from an agency.

## 2026-10-09 — Proof names only Tripadvisor (copy v9, ads v3 draft)
- Page and ads show only "5.0 on Tripadvisor, 153 reviews"; GuruWalk, GetYourGuide, Google and Viator are no longer named and "800+ reviews" is gone (it only exists as a cross-platform sum). No "#1" claim — no verified ranking. Sonya's GuruWalk quote is replaced by three review cards with original-English Tripadvisor reviews (Sarah, with family; Jordi, solo; Marvin, with family) (name, city, date; neutral dots instead of Tripadvisor's logo/bubbles; no screenshots — unreadable on mobile and uses another brand). **Why:** Adriano — naming free-tour platforms teaches visitors there is a free alternative. **Cost:** weaker volume signal (153 vs 800+ reviews).

## 2026-10-09 — Team, not Adriano, at the center (copy v8)
- Adriano asked not to be the center of the page. Form host line → "You'll talk to our local team on WhatsApp" (face kept, no name); "Who we are" rewritten about the team (no unconfirmed traveler count) (photo of Adriano in the team shirt kept for now — the team-shirt group photo did not look good); wall alt texts say "our guide". Sonya's GuruWalk quote kept — it is a real review. **Why:** the brand is To Know Salvador; a real face near the submit button still builds trust.

## 2026-10-09 — Headline: "arranged" instead of "booked" (copy v7)
- Hero headline is now "Your Salvador trip, planned and arranged by locals". **Why:** Adriano asked to drop "booked"; "organized" repeated "planned", "arranged" keeps the done-for-you promise and matches the ad headline "Salvador Trip, All Arranged". Ads still say "We book…"/"Booked for You" — revisit if the reason was to avoid promising bookings.

## 2026-10-08 — Fix: Adriano's photo is really Adriano
- The guide in most group photos is **Facundo**, not Adriano; the "Who we are" photo and the WhatsApp avatar next to "You'll talk to Adriano" showed Facundo. Both now use `public/adriano.avif` (Adriano, confirmed by the team). `public/happy-tour.avif` (a group with Adriano) replaced the weakest wall photo (a two-person selfie). **Why:** the visitor must see the face of the person who will answer on WhatsApp.
- Same day: avatar and "Who we are" switched to the team's photo of Adriano in the To Know Salvador T-shirt (`public/adriano-toknow.png`). **Why:** the branded shirt and badge read as an official guide; face fills the avatar. Low resolution (720×480) — replace with the original file when the team finds it.
- The team's photo of Adriano with a family (`public/adriano/adriano-with-family-01.JPG`) leads the proof wall; the Pelourinho selfie of Facundo with a group (`group-1`) left the wall at the team's request; the stadium photo stays. **Why:** first real family photo, and families/groups are the priority audience.
- Final wall order chosen by the team: family · Lacerda Elevator overlook (wide on desktop, `public/experiencias/historia-brasileira.avif`) · acarajé with a baiana (`public/acaraje-baiana.jpg`, team photo from the Viator listing) · Terreiro de Jesus group · Pelourinho groups ×2 · historic-center group (wide). The football-match photos left the wall at the team's request.
- 2026-10-09: hero photo → travelers at the Lacerda Elevator overlook (`public/experiencias/historia-brasileira.avif`); the baianas photo moved into the wall; wall order now family · Adriano with a group at night (`public/adriano/adriano-with-group-01.jpg`, wide on desktop) · acarajé · Terreiro de Jesus · baianas · guide with a couple in Pelourinho (`public/tour-pelourinho-casal.jpg`) · group listening to the guide in Terreiro de Jesus (`public/tour-grupo-guia.jpg`, wide). Team's choice; the last two come from the team's Tripadvisor listing (usage rights to confirm).
- Rule: name a person in alt text or copy only when the team has confirmed who is in the photo; otherwise write "our guide".

## 2026-10-08 — Proof section: group photo wall + Viator (copy v6)
- Proof opens with 7 real group photos (option A of 3 rendered; team chose it), then the ratings. TripAdvisor and Viator are one rating, "5.0 · TripAdvisor & Viator, 161 reviews", because Viator labels its 161 as combined Viator + Tripadvisor totals; "800+" stays the total (Viator never added). **Why:** the team found the proof weak (numbers and one quote, no faces); families and groups are the priority audience. Pre-launch, so no EXP.
- Same day: proof moved to right after the hero (mist background) and the wall's last photo replaced with the current hero photo (the hero gets a new photo). **Why:** visitors who scroll past the form are deciding whether to trust us; faces and ratings answer that before the explanation sections.
- Hero photo: travelers celebrating with baianas (source `public/DFCA324B-….jpeg`, 2501px), chosen by the team over the drummers photo; the drummers photo (team's own, `public/tambores-pelourinho.png`, sign cropped out) moves to the Culture card. **Why:** the hero shows travelers living local culture with locals — the "booked by locals" promise in one image — while the wall below adds more faces. Team confirmed they are comfortable using this scene (possibly a Candomblé popcorn ritual) as the main image.
- Google Ads: payment method added to take the R$ 1.200 → R$ 2.400 credit offer; tax info accepted (2026-10-07).

## 2026-10-07 — Phone validation with libphonenumber-js
- The WhatsApp field validates with Google's libphonenumber rules (libphonenumber-js 1.13.14, min bundle, ~43 KB gzipped, vendored, MIT), loaded lazily on the first form interaction; full country list (246) with the browser's country preselected; live preview "We'll message you at +1 415 555 0100"; fallback to calling-code rules if it fails to load. First JS library on the page — exception recorded in the sales-page-builder skill. **Why:** wrong numbers make a lead unreachable when the visitor doesn't send the WhatsApp message.
- Fix found while testing: the first form interaction is now detected on tap/click/change too (Safari doesn't focus radios on tap), so `form_start` is no longer undercounted on iPhone.

## 2026-10-07 — Lead conversion comes from GA4
- Google Ads "TKS Lead" is the GA4 key event `generate_lead` (property TKS Plan, G-2RZLNYF4ZG) imported into Google Ads; no Ads tag on the page (`adsId`/`adsConversion` empty). **Why:** Google Ads' new conversion setup only offered GA4-based web conversions for this site; with this volume the few hours of import delay don't matter. **Cost:** slightly less precise for visitors who refuse cookies.

## 2026-10-07 — Copy v5 and ads v2 approved
- Family/group subtitle (`landing-v5.md`) and the Family & group trips ad group (`ads-v2.md`, campaign plan v2) approved by the team.

## 2026-10-07 — Tilt toward families, groups and multi-service trips; no minimum
- Pricing is per person; a solo US$ 60 tour leaves only US$ 21 profit, below the estimated cost per sale (~R$ 500). Strategy: attract families/groups and multi-service trips (ad group, copy, landing line) without excluding anyone; no minimum order. **Why:** profit per sale must be ≥ ~2× cost per sale for reinvestment to compound; group size and number of services drive it. **Next:** measure leads and sales by travelers count before any harder targeting.

## 2026-10-07 — Travelers start at 0
- The travelers field starts at 0; Continue requires at least 1. Copy `landing-v4.md`. **Why:** a pre-filled 2 let people continue without choosing, sending a number they never picked. **Cost:** one extra tap for the most common case (couples).

## 2026-10-07 — Sales go back to Google Ads (no email field)
- Offline conversion "TKS Sale" imported daily from the sheet's "Google Ads import" tab (`gclid` + hashed phone, `valor`, `data_venda`), plus enhanced conversions for leads with the WhatsApp number at form submit. No email field. **Why:** the phone (E.164) already works as the match key when `gclid` is lost; an extra required field would cost conversions. Revisit an optional email if Google's match rate is low. "TKS Sale" stays secondary until ~30 sales/month.

## 2026-10-07 — Longer lead reference
- `Ref` is now `TKS-` + 6 characters from `ABCDEFGHJKMNPQRSTUVWXYZ23456789` (no 0/O, 1/I/L), e.g. `TKS-7KQ2MX`. Replaces the 4-hex format from the spec. **Why:** 4 hex gave ~26% chance of a duplicate at 200 leads/year; duplicates break the sheet ↔ WhatsApp match and Google Ads dedupes on it.

## 2026-10-07 — No budget question
- Removed "Budget per person" from the form and the `budget` sheet column; budget is discussed on WhatsApp. Copy `landing-v3.md`. **Why:** the team found asking about money right after name and WhatsApp too invasive; a shorter step 2 also lowers friction. **Cost:** no spend signal before the first conversation.

## 2026-10-07 — Landing v2 (pre-launch CRO audit)
- Form moves into the hero; step 1 asks month + trip length (buttons) + travelers instead of exact dates; confirmation state after submit; compact cookie bar; copy `landing-v2.md` approved with the design. Sheet columns `arrival`/`departure`/`dates_unknown` become `month`/`duration`. **Why:** the form sat 8.3 screens down; date pickers were the main friction; the cookie banner hid the CTA on small phones. Applied before launch, so no EXP entry.

## 2026-10-07 — Landing has its own visual identity
- The campaign page must not use `toknowsalvador.com` as a base for anything (colors, fonts, layout). It gets a new identity aimed at top conversion and visual quality; direction approved by the team is recorded in `marketing/design.md`. **Why:** the page is separate on purpose. **Supersedes:** first build, which reused the main site's dark base and DM Sans + Playfair.

## 2026-10-07 — Copy v1 approved
- `marketing/copy/landing-v1.md` and `marketing/copy/ads-v1.md` approved by the team. "Who we are" is provisional and will be revisited. **Why:** brief complete enough to launch; all claims verified.

## 2026-10-07 — Partners stay anonymous
- Partners are never named or linked on the page or in ads; the client deals only with To Know Salvador. Restaurants/events may be named later (on hold). **Why:** keep the relationship centralized with us.

## 2026-10-07 — Pricing: custom quote, no fixed fee
- No fixed planning fee. Price depends on what each traveler needs; the quote is built on WhatsApp and covers the services we provide (we deliver the trip, not only a plan). Page and ads never show a price; the offer is "free custom quote, pay only after you approve". **Why:** needs vary too much for a fixed price; understanding them requires a conversation. **Supersedes:** spec assumption of a separate planning fee.

## 2026-10-07 — Initial campaign setup
- Conversion = 2-step qualification form → Google Sheets → WhatsApp with prefilled text. Sales (quote + payment) happen on WhatsApp. **Why:** quote before charging; reliable Lead event for Google Ads; filters bad leads.
- English only. **Why:** validate the offer before multiplying cost.
- Google Search only, ≤ R$ 1.000/month. **Why:** budget; captures high intent.
- Leads stored in Google Sheets via Apps Script. **Why:** free, works on a static site.
- Landing in `plan/` of this repo, deployed by Cloudflare Pages to `plan.toknowsalvador.com`, noindex. **Why:** GitHub Pages allows one domain per repo; keeps page, skills and history together.
- Expected volume ~100–300 clicks and ~5–25 leads/month → no statistical A/B tests; use practical rules. **Why:** sample too small.
