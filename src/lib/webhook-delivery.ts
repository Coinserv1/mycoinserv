import { createHmac, randomUUID } from "node:crypto";

export interface WebhookDeliveryResult {
  ok: boolean;
  status?: number;
  error?: string;
}

interface SendWebhookOptions {
  url?: string;
  token?: string;
  signingSecret?: string;
  body: unknown;
  topic: string;
}

function signBody(body: string, timestamp: string, secret: string): string {
  const payload = `${timestamp}.${body}`;
  const digest = createHmac("sha256", secret).update(payload).digest("hex");
  return `v1=${digest}`;
}

export function isWebhookConfigured(url?: string): boolean {
  return Boolean(url);
}

export async function sendWebhook(options: SendWebhookOptions): Promise<WebhookDeliveryResult> {
  if (!options.url) {
    return { ok: false, error: "Webhook URL is not configured" };
  }

  const deliveryId = randomUUID();
  const timestamp = Math.floor(Date.now() / 1000).toString();
  const body = JSON.stringify(options.body);

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    "X-CoinServ-Delivery-Id": deliveryId,
    "X-CoinServ-Delivery-Timestamp": timestamp,
    "X-CoinServ-Delivery-Topic": options.topic,
    "X-CoinServ-Signature-Version": "v1",
  };

  if (options.token) {
    headers.Authorization = `Bearer ${options.token}`;
  }

  if (options.signingSecret) {
    headers["X-CoinServ-Signature"] = signBody(body, timestamp, options.signingSecret);
  }

  try {
    const response = await fetch(options.url, {
      method: "POST",
      headers,
      body,
      cache: "no-store",
    });

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        error: `Webhook returned ${response.status}`,
      };
    }

    return { ok: true, status: response.status };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error.message : "Unknown webhook delivery error",
    };
  }
}
