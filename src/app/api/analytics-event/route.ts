import { NextResponse } from "next/server";
import { z } from "zod/v4";
import { getRequestMeta } from "@/lib/attribution";
import { featureFlags } from "@/lib/feature-flags";
import { analyticsRoutingStatus, deliverAnalyticsEvent } from "@/lib/analytics-routing";

const analyticsEventSchema = z.object({
  eventName: z.string().min(1).max(120),
  params: z.record(z.string(), z.unknown()).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = analyticsEventSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json({ error: "Validation failed" }, { status: 400 });
    }

    // Do not fail user interaction if analytics mirror/routing is disabled.
    if (!featureFlags.analyticsMirror || !analyticsRoutingStatus().configured) {
      return NextResponse.json({ accepted: true, routed: false });
    }

    const delivery = await deliverAnalyticsEvent(
      result.data.eventName,
      result.data.params ?? {},
      getRequestMeta(request)
    );

    return NextResponse.json({
      accepted: true,
      routed: delivery.ok,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
