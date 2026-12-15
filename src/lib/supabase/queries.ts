import {
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
} from "@/lib/data/default-content";
import type { Project, ServiceItem, SiteSettings, Testimonial } from "@/types";
import { createServerSupabaseClient } from "./server";

export async function getSiteSettings(): Promise<SiteSettings> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return DEFAULT_SITE_SETTINGS;

    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (error || !data) return DEFAULT_SITE_SETTINGS;

    return {
      ...DEFAULT_SITE_SETTINGS,
      ...data,
      social_links: {
        ...DEFAULT_SITE_SETTINGS.social_links,
        ...(data.social_links || {}),
      },
    } as SiteSettings;
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function getPublishedServices(): Promise<ServiceItem[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return DEFAULT_SERVICES;

    const { data, error } = await supabase
      .from("services")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return DEFAULT_SERVICES;
    }

    return data.map((row) => {
      const fallback = DEFAULT_SERVICES.find((d) => d.slug === row.slug);
      return {
        ...fallback,
        ...row,
        faqs: Array.isArray(row.faqs) && row.faqs.length > 0 ? row.faqs : fallback?.faqs || [],
      } as ServiceItem;
    });
  } catch {
    return DEFAULT_SERVICES;
  }
}

export async function getServiceBySlug(slug: string): Promise<ServiceItem | null> {
  const services = await getPublishedServices();
  return services.find((s) => s.slug === slug) || null;
}

export async function getPublishedProjects(): Promise<Project[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return DEFAULT_PROJECTS;

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .eq("is_published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return DEFAULT_PROJECTS;
    }

    return data as Project[];
  } catch {
    return DEFAULT_PROJECTS;
  }
}

export async function getPublishedTestimonials(): Promise<Testimonial[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("testimonials")
      .select("*")
      .eq("is_published", true)
      .order("created_at", { ascending: false });

    if (error || !data) return [];
    return data as Testimonial[];
  } catch {
    return [];
  }
}
