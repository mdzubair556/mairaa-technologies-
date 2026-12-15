import { NextResponse } from "next/server";
import { logAdminActivity, requireAdminApi } from "@/lib/supabase/admin-api";
import { testimonialSchema } from "@/lib/validations/schemas";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const { id } = await params;
  const body = await request.json().catch(() => null);
  const parsed = testimonialSchema.partial().safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid testimonial fields." },
      { status: 400 }
    );
  }

  const { data, error } = await ctx.client
    .from("testimonials")
    .update(parsed.data)
    .eq("id", id)
    .select("*")
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await logAdminActivity(
    ctx.client,
    ctx.userId,
    ctx.email,
    "testimonial_updated",
    "testimonial",
    id
  );

  return NextResponse.json({ testimonial: data });
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const { id } = await params;
  const { error } = await ctx.client.from("testimonials").delete().eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  await logAdminActivity(
    ctx.client,
    ctx.userId,
    ctx.email,
    "testimonial_deleted",
    "testimonial",
    id
  );

  return NextResponse.json({ success: true });
}
