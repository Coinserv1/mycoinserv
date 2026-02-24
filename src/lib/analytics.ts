"use client";

type EventParams = Record<string, string | number | boolean | null | undefined>;

const ANALYTICS_MIRROR_ENABLED =
  process.env.NEXT_PUBLIC_ENABLE_ANALYTICS_MIRROR === "true" ||
  process.env.NEXT_PUBLIC_ENABLE_ANALYTICS_MIRROR === "1";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function mirrorEvent(eventName: string, params: EventParams) {
  if (!ANALYTICS_MIRROR_ENABLED) return;

  const payload = JSON.stringify({ eventName, params });

  try {
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" });
      navigator.sendBeacon("/api/analytics-event", blob);
      return;
    }
  } catch {
    // fall through to fetch
  }

  fetch("/api/analytics-event", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: payload,
    keepalive: true,
  }).catch(() => {
    // no-op: analytics should never block UX
  });
}

export function trackEvent(eventName: string, params: EventParams = {}) {
  if (typeof window === "undefined") return;

  const payload = {
    event: eventName,
    ...params,
  };

  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }

  mirrorEvent(eventName, params);
}
