import { NextResponse } from "next/server";
import { logAdminActivity, requireAdminApi } from "@/lib/supabase/admin-api";
import { serviceSchema } from "@/lib/validations/schemas";

export async function GET() {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const { data, error } = await ctx.client
    .from("services")
    .select("*")
    .order("display_order", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ services: data || [] });
}

export async function POST(request: Request) {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const body = await request.json().catch(() => null);
  const parsed = serviceSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid service fields." },
      { status: 400 }
    );
  }

  const { data, error } = await ctx.client
    .from("services")
    .insert(parsed.data)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await logAdminActivity(
    ctx.client,
    ctx.userId,
    ctx.email,
    "service_created",
    "service",
    data.id,
    { title: data.title }
  );

  return NextResponse.json({ service: data }, { status: 201 });
}
