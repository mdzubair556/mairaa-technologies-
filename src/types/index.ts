export type LeadStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "converted"
  | "archived";

export type UserRole = "admin" | "editor" | "user";

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  role: UserRole;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface Lead {
  id: string;
  full_name: string;
  company_name: string | null;
  email: string;
  phone: string;
  service_requested: string;
  budget: string;
  message: string;
  status: LeadStatus;
  source: string;
  notes: string | null;
  ip_hash?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  category: string;
  short_description: string;
  full_description: string | null;
  image_url: string | null;
  technologies: string[];
  live_url: string | null;
  is_demo: boolean;
  is_featured: boolean;
  is_published: boolean;
  display_order: number;
  status?: "completed" | "ongoing";
  deliverables?: string[];
  client_brands?: Array<{ label: string; note: string; logo?: string }>;
  created_at?: string;
  updated_at?: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  short_description: string;
  full_description: string | null;
  icon_name: string;
  features: string[];
  benefits: string[];
  faqs: ServiceFAQ[];
  is_published: boolean;
  display_order: number;
  deliverables?: string[];
  ideal_for?: string[];
  created_at?: string;
  updated_at?: string;
}

export interface Testimonial {
  id: string;
  author_name: string;
  author_role: string | null;
  company_name: string | null;
  quote: string;
  rating: number;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export interface SiteSettings {
  id: number;
  company_name: string;
  tagline: string;
  company_email: string;
  whatsapp_number: string;
  phone_number: string;
  company_address: string;
  social_links: {
    linkedin?: string;
    instagram?: string;
    x?: string;
    github?: string;
  };
  seo_title: string;
  seo_description: string;
  seo_keywords: string[];
  updated_at?: string;
}

export interface ActivityLog {
  id: string;
  actor_id: string | null;
  actor_email: string | null;
  action: string;
  entity_type: string;
  entity_id: string | null;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  slug: string;
  summary: string;
  challenges: string[];
  solutions: string[];
  recommended_services: string[];
  icon_name: string;
}

export interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  monthlyPrice: string;
  projectPrice: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
}
