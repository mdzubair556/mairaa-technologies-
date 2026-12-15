import { NextResponse } from "next/server";
import {
  createServerSupabaseClient,
  createServiceRoleClient,
  verifyAdminSession,
} from "./server";

export async function requireAdminApi() {
  const auth = await verifyAdminSession();

  if (!auth.authorized) {
    const status =
      auth.reason === "not_configured"
        ? 503
        : auth.reason === "forbidden"
        ? 403
        : 401;
    const message =
      auth.reason === "not_configured"
        ? "Supabase is not configured in environment variables."
        : auth.reason === "forbidden"
        ? "Forbidden: Admin privileges required."
        : "Unauthorized: Please sign in as an administrator.";

    return {
      ok: false as const,
      response: NextResponse.json({ error: message }, { status }),
    };
  }

  const client = createServiceRoleClient() ?? (await createServerSupabaseClient());
  if (!client) {
    return {
      ok: false as const,
      response: NextResponse.json(
        { error: "Database client unavailable." },
        { status: 503 }
      ),
    };
  }

  return {
    ok: true as const,
    client,
    userId: auth.userId!,
    email: auth.email || "",
    profile: auth.profile!,
  };
}

export async function logAdminActivity(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  client: any,
  actorId: string,
  actorEmail: string,
  action: string,
  entityType: string,
  entityId: string | null,
  metadata: Record<string, unknown> = {}
) {
  try {
    await client.from("activity_logs").insert({
      actor_id: actorId,
      actor_email: actorEmail,
      action,
      entity_type: entityType,
      entity_id: entityId,
      metadata,
    });
  } catch {
    // Non-blocking audit log insert
  }
}
