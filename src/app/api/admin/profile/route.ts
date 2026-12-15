import { NextResponse } from "next/server";
import { z } from "zod";
import { logAdminActivity, requireAdminApi } from "@/lib/supabase/admin-api";
import { sanitizeText } from "@/lib/validations/schemas";

const profileUpdateSchema = z.object({
  full_name: z.string().trim().min(2).max(120).transform(sanitizeText),
});

export async function GET() {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  return NextResponse.json({ profile: ctx.profile });
}

export async function PATCH(request: Request) {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const body = await request.json().catch(() => null);
  const parsed = profileUpdateSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid profile update." },
      { status: 400 }
    );
  }

  const { data, error } = await ctx.client
    .from("profiles")
    .update({ full_name: parsed.data.full_name })
    .eq("id", ctx.userId)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await logAdminActivity(
    ctx.client,
    ctx.userId,
    ctx.email,
    "profile_updated",
    "profile",
    ctx.userId
  );

  return NextResponse.json({ profile: data });
}
