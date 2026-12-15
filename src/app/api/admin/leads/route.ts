import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-api";

export async function GET() {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const { data, error } = await ctx.client
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ leads: data || [] });
}
