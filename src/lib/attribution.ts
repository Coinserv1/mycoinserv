export interface AttributionFields {
  sessionId?: string;
  firstTouchAt?: string;
  firstLandingUrl?: string;
  firstReferrer?: string;
  landingUrl?: string;
  pagePath?: string;
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  gclid?: string;
  fbclid?: string;
  msclkid?: string;
}

export interface RequestMeta {
  userAgent?: string;
  referer?: string;
  forwardedFor?: string;
  origin?: string;
  host?: string;
}

const ADVANCED_ATTRIBUTION_ENABLED =
  process.env.NEXT_PUBLIC_ENABLE_ADVANCED_ATTRIBUTION === "true" ||
  process.env.NEXT_PUBLIC_ENABLE_ADVANCED_ATTRIBUTION === "1";

function pickParam(params: URLSearchParams, key: string): string | undefined {
  const value = params.get(key);
  return value?.trim() ? value.trim() : undefined;
}

const ATTRIBUTION_KEY = "coinserv-attribution";
const SESSION_KEY = "coinserv-session-id";

interface StoredAttribution {
  firstTouchAt?: string;
  firstLandingUrl?: string;
  firstReferrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmTerm?: string;
  utmContent?: string;
  gclid?: string;
  fbclid?: string;
  msclkid?: string;
}

function makeSessionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function getSessionId(): string {
  try {
    const existing = window.sessionStorage.getItem(SESSION_KEY);
    if (existing) return existing;
    const created = makeSessionId();
    window.sessionStorage.setItem(SESSION_KEY, created);
    return created;
  } catch {
    return makeSessionId();
  }
}

function readStoredAttribution(): StoredAttribution {
  try {
    const raw = window.localStorage.getItem(ATTRIBUTION_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StoredAttribution;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function writeStoredAttribution(value: StoredAttribution) {
  try {
    window.localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(value));
  } catch {
    // no-op if storage is unavailable
  }
}

export function getClientAttribution(): AttributionFields {
  if (typeof window === "undefined") return {};

  const url = new URL(window.location.href);
  const params = url.searchParams;

  const basicAttribution: AttributionFields = {
    landingUrl: url.href,
    pagePath: `${url.pathname}${url.search}`,
    referrer: document.referrer || undefined,
    utmSource: pickParam(params, "utm_source"),
    utmMedium: pickParam(params, "utm_medium"),
    utmCampaign: pickParam(params, "utm_campaign"),
    utmTerm: pickParam(params, "utm_term"),
    utmContent: pickParam(params, "utm_content"),
    gclid: pickParam(params, "gclid"),
    fbclid: pickParam(params, "fbclid"),
    msclkid: pickParam(params, "msclkid"),
  };

  if (!ADVANCED_ATTRIBUTION_ENABLED) {
    return basicAttribution;
  }

  const existing = readStoredAttribution();

  const currentTouch: StoredAttribution = {
    firstTouchAt: existing.firstTouchAt || new Date().toISOString(),
    firstLandingUrl: existing.firstLandingUrl || url.href,
    firstReferrer: existing.firstReferrer || document.referrer || undefined,
    utmSource: existing.utmSource || pickParam(params, "utm_source"),
    utmMedium: existing.utmMedium || pickParam(params, "utm_medium"),
    utmCampaign: existing.utmCampaign || pickParam(params, "utm_campaign"),
    utmTerm: existing.utmTerm || pickParam(params, "utm_term"),
    utmContent: existing.utmContent || pickParam(params, "utm_content"),
    gclid: existing.gclid || pickParam(params, "gclid"),
    fbclid: existing.fbclid || pickParam(params, "fbclid"),
    msclkid: existing.msclkid || pickParam(params, "msclkid"),
  };
  writeStoredAttribution(currentTouch);

  return {
    sessionId: getSessionId(),
    firstTouchAt: currentTouch.firstTouchAt,
    firstLandingUrl: currentTouch.firstLandingUrl,
    firstReferrer: currentTouch.firstReferrer,
    landingUrl: basicAttribution.landingUrl,
    pagePath: basicAttribution.pagePath,
    referrer: basicAttribution.referrer,
    utmSource: pickParam(params, "utm_source") || currentTouch.utmSource,
    utmMedium: pickParam(params, "utm_medium") || currentTouch.utmMedium,
    utmCampaign: pickParam(params, "utm_campaign") || currentTouch.utmCampaign,
    utmTerm: pickParam(params, "utm_term") || currentTouch.utmTerm,
    utmContent: pickParam(params, "utm_content") || currentTouch.utmContent,
    gclid: pickParam(params, "gclid") || currentTouch.gclid,
    fbclid: pickParam(params, "fbclid") || currentTouch.fbclid,
    msclkid: pickParam(params, "msclkid") || currentTouch.msclkid,
  };
}

export function getRequestMeta(request: Request): RequestMeta {
  return {
    userAgent: request.headers.get("user-agent") || undefined,
    referer: request.headers.get("referer") || undefined,
    forwardedFor: request.headers.get("x-forwarded-for") || undefined,
    origin: request.headers.get("origin") || undefined,
    host: request.headers.get("host") || undefined,
  };
}
