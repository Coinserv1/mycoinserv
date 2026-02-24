# CoinServ Measurement Plan

This document defines the conversion and attribution telemetry emitted by the site.

## Right-Sized Defaults

For a lean production setup, keep advanced capabilities off until needed:

- `ENABLE_LEAD_SCORING=false`
- `NEXT_PUBLIC_ENABLE_ADVANCED_ATTRIBUTION=false`
- `NEXT_PUBLIC_ENABLE_ANALYTICS_MIRROR=false`

Core tracking, lead routing, SEO, and GA/GTM still operate with these defaults.

## Event Taxonomy

- `page_view`
  - Fires on route changes.
  - Params: `page_path`

- `phone_click`
  - Fires when any `tel:` link is clicked.
  - Params: `phone`, `link_text`, `page_path`

- `contact_cta_click`
  - Fires when links to `/contact` are clicked.
  - Params: `destination`, `link_text`, `page_path`

- `financing_apply_cta_click`
  - Fires when links to `/financing/apply` are clicked.
  - Params: `destination`, `link_text`, `page_path`

- `shortlist_add`
  - Fired when a product is added to shortlist.
  - Params: `category`, `product_slug`, `product_name`

- `shortlist_remove`
  - Fired when a product is removed from shortlist.
  - Params: `category`, `product_slug`, `product_name`

- `shortlist_limit_reached`
  - Fired when user attempts to exceed shortlist max.
  - Params: `category`

- `shortlist_clear`
  - Fired when shortlist is cleared.
  - Params: `category`

- `shortlist_request_quote_click`
  - Fired when user clicks shortlist quote CTA.
  - Params: `category`, `shortlist_count`

- `quote_form_submit_success`
  - Fired on successful quote form submission.
  - Params: `machine_type`, `location_type`, `timeline`

- `quote_form_submit_error`
  - Fired on quote form failure.
  - Params: `status`

- `financing_form_submit_success`
  - Fired on successful financing submission.
  - Params: `machine_count`, `financed_before`

- `financing_form_submit_error`
  - Fired on financing submission failure.
  - Params: `status`

## Lead Payload Attribution Fields

Quote and financing submissions include these fields in API payloads:

- Session + first-touch:
  - `sessionId`
  - `firstTouchAt`
  - `firstLandingUrl`
  - `firstReferrer`

- Last-touch/context:
  - `landingUrl`
  - `pagePath`
  - `referrer`

- Campaign and click IDs:
  - `utmSource`, `utmMedium`, `utmCampaign`, `utmTerm`, `utmContent`
  - `gclid`, `fbclid`, `msclkid`

- Server request context (added server-side before webhook routing):
  - `requestMeta.userAgent`
  - `requestMeta.referer`
  - `requestMeta.forwardedFor`
  - `requestMeta.origin`
  - `requestMeta.host`

## Lead Scoring Fields

Lead payloads now include a `leadScore` object:

- `leadScore.score` (0-100)
- `leadScore.temperature` (`hot`, `warm`, `cold`)
- `leadScore.reasons` (array of scoring drivers)

Scoring is calculated server-side:

- Quote scoring considers timeline, budget, phone availability, machine specificity, and requirement detail.
- Financing scoring considers machine count intent, financing history, contactability, and qualification detail.

## Server-Side Analytics Mirror

Client events are mirrored to `/api/analytics-event` and can optionally forward to `ANALYTICS_WEBHOOK_URL`.

Mirrored envelope includes:

- `version`
- `eventId`
- `eventName`
- `occurredAt`
- `params`
- `requestMeta.*`

## GTM / GA4 Setup Notes

- Create GA4 custom events matching the names above.
- Mark these as conversions:
  - `quote_form_submit_success`
  - `financing_form_submit_success`
  - `phone_click` (optional, if calls are a KPI)
- Register useful custom dimensions:
  - `machine_type`, `location_type`, `timeline`
  - `link_text`, `destination`
  - `category`, `product_slug`

## Ad Platform Mapping

- Google Ads primary conversion:
  - `quote_form_submit_success`
- Secondary conversions:
  - `financing_form_submit_success`, `phone_click`
- Use UTM and click ID fields in webhook payloads to enrich CRM attribution.

## Webhook Signing Verification

If signing secrets are configured, outgoing lead/analytics webhooks include:

- `X-CoinServ-Signature` (`v1=<hmac_sha256_hex>`)
- `X-CoinServ-Delivery-Timestamp` (unix seconds)
- `X-CoinServ-Delivery-Id`
- `X-CoinServ-Delivery-Topic`

Verification input:

- signed payload string = `<timestamp>.<raw_request_body>`
- compare HMAC-SHA256(secret, signed payload) with `X-CoinServ-Signature` value.
