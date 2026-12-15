import { NextResponse } from "next/server";
import { logAdminActivity, requireAdminApi } from "@/lib/supabase/admin-api";
import { projectSchema } from "@/lib/validations/schemas";

export async function GET() {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const { data, error } = await ctx.client
    .from("projects")
    .select("*")
    .order("display_order", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ projects: data || [] });
}

export async function POST(request: Request) {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const body = await request.json().catch(() => null);
  const parsed = projectSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid project fields." },
      { status: 400 }
    );
  }

  const { data, error } = await ctx.client
    .from("projects")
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
    "project_created",
    "project",
    data.id,
    { title: data.title }
  );

  return NextResponse.json({ project: data }, { status: 201 });
}
