import { NextResponse } from "next/server";
import { logAdminActivity, requireAdminApi } from "@/lib/supabase/admin-api";
import { testimonialSchema } from "@/lib/validations/schemas";

export async function GET() {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const { data, error } = await ctx.client
    .from("testimonials")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ testimonials: data || [] });
}

export async function POST(request: Request) {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const body = await request.json().catch(() => null);
  const parsed = testimonialSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid testimonial fields." },
      { status: 400 }
    );
  }

  const { data, error } = await ctx.client
    .from("testimonials")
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
    "testimonial_created",
    "testimonial",
    data.id,
    { author_name: data.author_name }
  );

  return NextResponse.json({ testimonial: data }, { status: 201 });
}
