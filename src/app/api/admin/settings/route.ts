import { NextResponse } from "next/server";
import { logAdminActivity, requireAdminApi } from "@/lib/supabase/admin-api";
import { siteSettingsSchema } from "@/lib/validations/schemas";

export async function GET() {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const { data, error } = await ctx.client
    .from("site_settings")
    .select("*")
    .eq("id", 1)
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ settings: data });
}

export async function PUT(request: Request) {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const body = await request.json().catch(() => null);
  const parsed = siteSettingsSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid settings fields." },
      { status: 400 }
    );
  }

  const { data, error } = await ctx.client
    .from("site_settings")
    .upsert({ id: 1, ...parsed.data })
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await logAdminActivity(
    ctx.client,
    ctx.userId,
    ctx.email,
    "settings_updated",
    "site_settings",
    "1"
  );

  return NextResponse.json({ settings: data });
}
