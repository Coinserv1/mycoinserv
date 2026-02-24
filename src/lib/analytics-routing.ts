import { randomUUID } from "node:crypto";
import { isWebhookConfigured, sendWebhook, type WebhookDeliveryResult } from "@/lib/webhook-delivery";

type AnalyticsSource = "client";

interface AnalyticsEnvelope {
  version: "2026-02-24";
  eventId: string;
  source: AnalyticsSource;
  eventName: string;
  occurredAt: string;
  params: Record<string, unknown>;
  requestMeta?: unknown;
}

const ANALYTICS_WEBHOOK_URL = process.env.ANALYTICS_WEBHOOK_URL;
const ANALYTICS_WEBHOOK_TOKEN = process.env.ANALYTICS_WEBHOOK_TOKEN;
const ANALYTICS_WEBHOOK_SIGNING_SECRET = process.env.ANALYTICS_WEBHOOK_SIGNING_SECRET;

export function analyticsRoutingStatus() {
  return {
    configured: isWebhookConfigured(ANALYTICS_WEBHOOK_URL),
    signingEnabled: Boolean(ANALYTICS_WEBHOOK_SIGNING_SECRET),
  };
}

export async function deliverAnalyticsEvent(
  eventName: string,
  params: Record<string, unknown>,
  requestMeta?: unknown
): Promise<WebhookDeliveryResult> {
  const envelope: AnalyticsEnvelope = {
    version: "2026-02-24",
    eventId: randomUUID(),
    source: "client",
    eventName,
    occurredAt: new Date().toISOString(),
    params,
    requestMeta,
  };

  return sendWebhook({
    url: ANALYTICS_WEBHOOK_URL,
    token: ANALYTICS_WEBHOOK_TOKEN,
    signingSecret: ANALYTICS_WEBHOOK_SIGNING_SECRET,
    topic: `analytics.${eventName}`,
    body: envelope,
  });
}
