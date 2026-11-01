# Experiments

One entry per change that could move a metric. Low volume is expected: "inconclusive" is a valid verdict.

Entry format:

## EXP-NNN — <short title>
- **Owner skill:** <skill>
- **Hypothesis:** If we <change>, then <metric> will <direction> because <reason>.
- **Change:** <what exactly changed, file/campaign element, version>
- **Start / end:** YYYY-MM-DD / YYYY-MM-DD
- **Before:** <metric values + period>
- **After:** <metric values + period>
- **Verdict:** won | lost | inconclusive — <one sentence; sample size>
- **Next:** <follow-up or "none">

<!-- entries below, newest first -->

## EXP-002 — Quote by WhatsApp or email (landing v11)
- **Owner skill:** sales-page-builder
- **Hypothesis:** If step 2 lets visitors choose email instead of WhatsApp, and the form says "WhatsApp or email" from the first screen, then step 2 → submit will rise, because visitors who don't want to open a WhatsApp chat with a company they just found now have a lower-commitment way to get the quote (4 Clarity recordings gave up at step 2 when they saw WhatsApp).
- **Change:** `marketing/copy/landing-v11.md` built into `plan/` (form card subline, step 1 microcopy, step 2 channel choice + email field, email confirmation, How it works, FAQ); sheet gets `channel` and `email`; team notified by email for email leads.
- **Start / end:** 2026-11-01 (release) / 2026-11-15 (≥ 2 weeks; same window as EXP-001, read on a different stage)
- **Release checks:** 98 tests pass; headless Chromium (iPhone 14 + 1440px): WhatsApp path unchanged (redirect with Ref), email path validates, shows the confirmation and posts `channel`/`email` with `gclid`; Lighthouse mobile 97 performance / 100 accessibility; Apps Script new version deployed before the page, test lead TKS-TESTE2 reached the sheet (columns U/V) and the team notification arrived (row deleted).
- **Before:** 2026-10-10 – 2026-10-31: 27 visitors reached step 2, 5 submitted (19%); 2026-10-24 – 31 (clean `form_start`): 7 reached step 2, 0 submitted.
- **After:** —
- **Verdict:** —
- **Next:** —

## EXP-001 — Things to do ads: tour first, less "free" (ads v5)
- **Owner skill:** offer-copywriter
- **Hypothesis:** If the Things to do ads drop the "free list/guide" headlines and the "free" quote line and lead with tours (the rest as add-ons), then more quotes get an answer, because travelers arrive expecting a paid guided tour instead of free planning and the quote no longer breaks their expectation.
- **Change:** `marketing/copy/ads-v5.md`, Things to do block only (headlines, descriptions, path). Other groups unchanged. Goes live with the WhatsApp quote opening with the tour (decision 2026-10-24).
- **Start / end:** 2026-11-01 (moved from 2026-10-31) / 2026-11-15 (≥ 2 weeks)
- **Note (2026-11-01):** week 2026-10-24–31 had 0 leads; Clarity and GA4 show the page's step 2 (WhatsApp hand-off) blocking submissions. If EXP-002 (step 2) also goes live in this window, read EXP-001 only on its own stage (quotes answered / sales), not on lead count.
- **Before:** 2026-10-10 – 2026-10-23: 173 clicks, CTR 5,51%, 5 leads (CVR 2,9%), cost per lead R$ 93,93, 4 quotes, 0 answered after the quote, 0 sales.
- **After:** —
- **Verdict:** —
- **Next:** —
