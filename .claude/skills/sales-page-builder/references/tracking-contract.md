# Tracking contract

Changing anything here requires updating `plan/js/lead.mjs`, `plan/js/app.mjs`, `integrations/apps-script/Code.gs` and their tests together.

## CONFIG (`plan/js/config.mjs`)

| Key | Example | Empty means |
|---|---|---|
| `whatsappNumber` | `5571993719791` | never empty |
| `ga4Id` | `G-ABC123XYZ` | gtag not loaded; events are no-ops |
| `adsId` | `AW-123456789` | Ads tag not configured — **keep empty**: the lead conversion is the GA4 `generate_lead` imported into Google Ads |
| `adsConversion` | `AW-123456789/AbCdEf` | conversion not sent — **keep empty** (setting it would count every lead twice) |
| `leadEndpoint` | Apps Script `/exec` URL | lead not posted; WhatsApp still opens |
| `clarityId` | Microsoft Clarity project ID | Clarity not loaded |

## GA4 events

| Event | When | Params |
|---|---|---|
| `form_start` | first click, focus, change or key press inside the form (once per page view; not `pointerdown`, which also fires when a finger only scrolls the page) | — |
| `form_step_2` | step 1 validated, step 2 shown | `people` |
| `generate_lead` | step 2 validated, before redirect (or before the email confirmation) | `lead_id`, `channel` (`whatsapp`/`email`) |
| `whatsapp_click` | right before redirect — WhatsApp leads only | `lead_id` |

Google Ads lead conversion: "TKS Lead" in Google Ads is the GA4 `generate_lead` event (linked property TKS Plan, G-2RZLNYF4ZG). The tag-based `conversion` event in `app.mjs` only fires if `adsConversion` is set — leave it empty.

## Microsoft Clarity

- Every GA4 event above is also sent as a Clarity custom event with the same name (`clarity('event', name)`, no params), so recordings and heatmaps can be filtered by funnel stage.
- Custom tags set on load by `clarityTags()` in `lead.mjs`: `source` (`utm_source` or `direct`), `utm_term`, `utm_content` (ad group ID), `utm_campaign` (only when present), `gclid` (`yes`/`no` — never the ID itself), `audience` (when set). On `form_step_2`: tag `people`.
- Never send name, phone or `lead_id` to Clarity.
- Known limit (measured 2026-10-11, clarity.js 0.8.72): Clarity uploads in batches with a delay that grows by ~1 s per batch (max 30 s) and sends nothing pending on page exit. The WhatsApp redirect leaves after 0.8 s, so `generate_lead`, `whatsapp_click` and the final click usually never reach Clarity — confirmed in headless tests and in the team's phone test (`clarity('upgrade')` does not change this). Count leads in GA4/the sheet; use Clarity for behaviour up to step 2. Lengthening the redirect to fix this trades conversions for analytics — only with a team decision.

## Lead payload / sheet columns (in order)

`timestamp, lead_id, name, whatsapp, people, month, duration, interests, utm_source, utm_medium, utm_campaign, utm_term, utm_content, gclid, landing_url, channel, email` (`month` = `YYYY-MM` or `not-sure`; `duration` = one of `DURATIONS` in `lead.mjs` or empty; `channel` = `whatsapp` or `email`; `whatsapp` is empty for email leads and `email` empty for WhatsApp leads). Sheet column order: the form columns up to `landing_url`, then `status` (default `novo`), `valor`, `data_venda`, `lucro`, `valor_orcamento` (filled by the team), then `channel`, `email`. Email leads trigger a notification to `NOTIFY_EMAIL` in `Code.gs` (a mail failure never loses the row).

## Enhanced conversions and offline sales

- On submit, before the conversion events: `gtag('set', 'user_data', userDataFor(payload))` — the E.164 WhatsApp number, or the email for email leads; Google hashes it on the device and only sends it with `ad_user_data` consent. GA4 must have **"User-provided data collection"** turned on (Admin → Data collection) for it to reach Google Ads.
- Sales go back to Google Ads through the "Google Ads import" tab built by `refreshAdsImport()` in `Code.gs`: `gclid` + SHA-256 of the phone, conversion "TKS Sale", noon of `data_venda` (America/Bahia), `valor` in BRL.

## Phone field

`countryCode` holds an ISO country (`US`, `CA`, `GB`… or `other`). `normalizePhone` uses libphonenumber-js once `setPhoneLibrary` received it (real per-country validation, repeated country code fixed, `+`/`00` input wins over the selector) and falls back to `FALLBACK_COUNTRIES` calling codes before it loads. The sheet always receives E.164 (`+14155550100`).

## Audience parameter

`?audience=family` (set by the Family & group trips ad group's Final URL suffix) shows the `[data-audience="family"]` subtitle in the form card. Allowed values live in `AUDIENCES` in `lead.mjs`.

## Lead reference

`lead_id` = `TKS-` + 6 characters from `ABCDEFGHJKMNPQRSTUVWXYZ23456789` (`generateLeadId` in `plan/js/lead.mjs`). Same value in the sheet, the WhatsApp prefill (`Ref:`), the confirmation screen, GA4 `lead_id` and the Ads `transaction_id`.

## Invariants

- WhatsApp leads: redirect to WhatsApp happens exactly once per submit, within 1 s, whatever happens to gtag or the endpoint. Email leads: no redirect; the confirmation shows the email and the Ref.
- Consent defaults: `denied` for `ad_storage`, `ad_user_data`, `ad_personalization`, `analytics_storage` in EEA + GB + CH; `granted` elsewhere; banner updates on choice.
