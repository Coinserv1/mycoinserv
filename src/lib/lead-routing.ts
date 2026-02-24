type LeadType = "contact_quote" | "financing_application";

interface LeadEnvelope {
  version: "2026-02-24";
  eventId: string;
  type: LeadType;
  submittedAt: string;
  source: "website";
  payload: Record<string, unknown>;
}

interface LeadDeliveryResult {
  ok: boolean;
  status?: number;
  error?: string;
}

import { randomUUID } from "node:crypto";
import { isWebhookConfigured, sendWebhook } from "@/lib/webhook-delivery";

const WEBHOOK_URL = process.env.LEAD_WEBHOOK_URL;
const WEBHOOK_TOKEN = process.env.LEAD_WEBHOOK_TOKEN;
const WEBHOOK_SIGNING_SECRET = process.env.LEAD_WEBHOOK_SIGNING_SECRET;

function isConfigured(): boolean {
  return isWebhookConfigured(WEBHOOK_URL);
}

export async function deliverLead(
  type: LeadType,
  payload: Record<string, unknown>
): Promise<LeadDeliveryResult> {
  const envelope: LeadEnvelope = {
    version: "2026-02-24",
    eventId: randomUUID(),
    type,
    submittedAt: new Date().toISOString(),
    source: "website",
    payload,
  };

  const firstTry = await sendWebhook({
    url: WEBHOOK_URL,
    token: WEBHOOK_TOKEN,
    signingSecret: WEBHOOK_SIGNING_SECRET,
    topic: `lead.${type}`,
    body: envelope,
  });
  if (firstTry.ok) return firstTry;

  // One quick retry handles transient network/webhook hiccups.
  await new Promise((resolve) => setTimeout(resolve, 300));
  return sendWebhook({
    url: WEBHOOK_URL,
    token: WEBHOOK_TOKEN,
    signingSecret: WEBHOOK_SIGNING_SECRET,
    topic: `lead.${type}`,
    body: envelope,
  });
}

export function leadRoutingStatus() {
  return {
    configured: isConfigured(),
    signingEnabled: Boolean(WEBHOOK_SIGNING_SECRET),
  };
}
