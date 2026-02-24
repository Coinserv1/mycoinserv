import { NextResponse } from "next/server";
import { getRequestMeta } from "@/lib/attribution";
import { featureFlags } from "@/lib/feature-flags";
import { contactFormSchema } from "@/lib/schemas";
import { scoreQuoteLead } from "@/lib/lead-scoring";
import { deliverLead, leadRoutingStatus } from "@/lib/lead-routing";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = contactFormSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: result.error.issues },
        { status: 400 }
      );
    }

    if (!leadRoutingStatus().configured) {
      return NextResponse.json(
        { error: "Lead routing is not configured on this environment." },
        { status: 503 }
      );
    }

    const leadScore = featureFlags.leadScoring ? scoreQuoteLead(result.data) : undefined;
    const delivery = await deliverLead("contact_quote", {
      ...result.data,
      ...(leadScore ? { leadScore } : {}),
      requestMeta: getRequestMeta(request),
    });
    if (!delivery.ok) {
      return NextResponse.json(
        { error: "Unable to route quote request right now. Please call sales directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true, routed: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
