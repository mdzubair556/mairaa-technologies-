import { NextResponse } from "next/server";
import {
  checkRateLimit,
  getClientIp,
  hashClientIp,
} from "@/lib/security/rate-limit";
import { getSupabasePublicConfig } from "@/lib/supabase/config";
import {
  createServerSupabaseClient,
  createServiceRoleClient,
} from "@/lib/supabase/server";
import { leadSubmissionSchema } from "@/lib/validations/schemas";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const ipHash = hashClientIp(ip);

    const rate = checkRateLimit(`lead:${ipHash}`, 5, 60_000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error: `Too many requests. Please wait ${rate.retryAfterSeconds} seconds before trying again.`,
        },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const parsed = leadSubmissionSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          error: firstIssue?.message || "Please check all required fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Anti-spam verification: honeypot, minimum dwell time, human challenge
    if (data.website_url && data.website_url.length > 0) {
      return NextResponse.json(
        { error: "Submission rejected by spam protection." },
        { status: 400 }
      );
    }

    if (
      typeof data.form_started_at === "number" &&
      Date.now() - data.form_started_at < 1500
    ) {
      return NextResponse.json(
        { error: "Submission was too fast. Please review your details and retry." },
        { status: 400 }
      );
    }

    if (data.human_answer !== data.human_expected) {
      return NextResponse.json(
        { error: "Incorrect spam-check answer. Please solve the simple math question." },
        { status: 400 }
      );
    }

    const { isConfigured } = getSupabasePublicConfig();
    if (!isConfigured) {
      return NextResponse.json(
        {
          error:
            "Supabase database is not configured yet in environment variables. Please configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY, or contact us directly via WhatsApp / email.",
          code: "SUPABASE_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    const serviceClient = createServiceRoleClient();
    const supabase = serviceClient ?? (await createServerSupabaseClient());

    if (!supabase) {
      return NextResponse.json(
        { error: "Database connection unavailable." },
        { status: 503 }
      );
    }

    const { data: inserted, error: insertError } = await supabase
      .from("leads")
      .insert({
        full_name: data.full_name,
        company_name: data.company_name || null,
        email: data.email,
        phone: data.phone,
        service_requested: data.service_requested,
        budget: data.budget,
        message: data.message,
        status: "new",
        source: "website_contact_form",
        ip_hash: ipHash,
      })
      .select("id, created_at")
      .single();

    if (insertError) {
      console.error("[Lead Insert Error]", insertError.message);
      return NextResponse.json(
        {
          error:
            "Could not save your enquiry right now. Please verify your Supabase schema migration or reach out via WhatsApp.",
        },
        { status: 500 }
      );
    }

    // Record activity log when service-role client is available
    if (serviceClient && inserted?.id) {
      await serviceClient.from("activity_logs").insert({
        action: "lead_submitted",
        entity_type: "lead",
        entity_id: inserted.id,
        metadata: {
          service_requested: data.service_requested,
          budget: data.budget,
        },
      });
    }

    return NextResponse.json(
      {
        success: true,
        message:
          "Thank you! Your project enquiry has been received. Our solutions architect will contact you shortly.",
        leadId: inserted?.id,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/leads]", err);
    return NextResponse.json(
      { error: "Unexpected server error while processing your enquiry." },
      { status: 500 }
    );
  }
}
