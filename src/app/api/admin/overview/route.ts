import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/admin-api";

export async function GET() {
  const ctx = await requireAdminApi();
  if (!ctx.ok) return ctx.response;

  const [leadsRes, projectsRes, servicesRes, testimonialsRes, logsRes] =
    await Promise.all([
      ctx.client.from("leads").select("id, status, service_requested, created_at"),
      ctx.client.from("projects").select("id, category, is_published"),
      ctx.client.from("services").select("id, is_published"),
      ctx.client.from("testimonials").select("id, is_published"),
      ctx.client
        .from("activity_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(15),
    ]);

  const leads = leadsRes.data || [];
  const projects = projectsRes.data || [];
  const services = servicesRes.data || [];
  const testimonials = testimonialsRes.data || [];

  const stats = {
    totalEnquiries: leads.length,
    newEnquiries: leads.filter((l) => l.status === "new").length,
    contactedEnquiries: leads.filter((l) => l.status === "contacted").length,
    qualifiedEnquiries: leads.filter((l) => l.status === "qualified").length,
    convertedLeads: leads.filter((l) => l.status === "converted").length,
    totalProjects: projects.length,
    publishedProjects: projects.filter((p) => p.is_published).length,
    activeServices: services.filter((s) => s.is_published).length,
    totalServices: services.length,
    publishedTestimonials: testimonials.filter((t) => t.is_published).length,
  };

  return NextResponse.json({
    stats,
    leadsSummary: leads,
    projectsSummary: projects,
    activityLogs: logsRes.data || [],
  });
}
