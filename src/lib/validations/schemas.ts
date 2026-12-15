import { z } from "zod";

export function sanitizeText(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[<>]/g, "")
    .trim();
}

export const leadSubmissionSchema = z.object({
  full_name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(120, "Full name is too long.")
    .transform(sanitizeText),
  company_name: z
    .string()
    .trim()
    .max(120, "Company name is too long.")
    .optional()
    .default("")
    .transform((v) => sanitizeText(v)),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(180, "Email address is too long.")
    .transform((v) => v.toLowerCase()),
  phone: z
    .string()
    .trim()
    .min(6, "Please enter a valid phone or WhatsApp number.")
    .max(40, "Phone number is too long.")
    .regex(/^[+\d\s().-]+$/, "Phone number contains invalid characters."),
  service_requested: z
    .string()
    .trim()
    .min(2, "Please select a service.")
    .max(120)
    .transform(sanitizeText),
  budget: z
    .string()
    .trim()
    .min(2, "Please select an estimated project budget.")
    .max(80)
    .transform(sanitizeText),
  message: z
    .string()
    .trim()
    .min(10, "Please describe your project in at least 10 characters.")
    .max(4000, "Description must be under 4000 characters.")
    .transform(sanitizeText),
  website_url: z.string().max(0, "Spam detected.").optional().default(""),
  form_started_at: z.number().optional(),
  human_answer: z.number().int(),
  human_expected: z.number().int(),
});

export const leadUpdateSchema = z.object({
  status: z.enum(["new", "contacted", "qualified", "converted", "archived"]).optional(),
  notes: z.string().max(2000).nullable().optional(),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2).max(160).transform(sanitizeText),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(160)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only."),
  category: z.string().trim().min(2).max(100).transform(sanitizeText),
  short_description: z.string().trim().min(10).max(500).transform(sanitizeText),
  full_description: z.string().trim().max(4000).nullable().optional(),
  image_url: z.string().trim().max(1000).nullable().optional(),
  technologies: z.array(z.string().trim().min(1).max(60)).default([]),
  live_url: z.string().trim().max(500).nullable().optional(),
  is_demo: z.boolean().default(true),
  is_featured: z.boolean().default(false),
  is_published: z.boolean().default(true),
  display_order: z.number().int().min(0).max(9999).default(0),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(2).max(160).transform(sanitizeText),
  slug: z
    .string()
    .trim()
    .min(2)
    .max(160)
    .regex(/^[a-z0-9-]+$/, "Slug must contain lowercase letters, numbers, and hyphens only."),
  category: z.string().trim().min(2).max(100).transform(sanitizeText),
  short_description: z.string().trim().min(10).max(500).transform(sanitizeText),
  full_description: z.string().trim().max(4000).nullable().optional(),
  icon_name: z.string().trim().min(2).max(40).default("Cpu"),
  features: z.array(z.string().trim().min(1).max(160)).default([]),
  benefits: z.array(z.string().trim().min(1).max(300)).default([]),
  faqs: z
    .array(
      z.object({
        question: z.string().trim().min(3).max(300),
        answer: z.string().trim().min(3).max(1200),
      })
    )
    .default([]),
  is_published: z.boolean().default(true),
  display_order: z.number().int().min(0).max(9999).default(0),
});

export const testimonialSchema = z.object({
  author_name: z.string().trim().min(2).max(120).transform(sanitizeText),
  author_role: z.string().trim().max(120).nullable().optional(),
  company_name: z.string().trim().max(120).nullable().optional(),
  quote: z.string().trim().min(10).max(1000).transform(sanitizeText),
  rating: z.number().int().min(1).max(5).default(5),
  is_published: z.boolean().default(false),
});

export const siteSettingsSchema = z.object({
  company_name: z.string().trim().min(2).max(120).transform(sanitizeText),
  tagline: z.string().trim().min(2).max(200).transform(sanitizeText),
  company_email: z.string().trim().email().max(180),
  whatsapp_number: z
    .string()
    .trim()
    .regex(/^\d{7,15}$/, "WhatsApp number must contain 7 to 15 digits with country code (no + or spaces)."),
  phone_number: z.string().trim().min(6).max(40),
  company_address: z.string().trim().min(5).max(300).transform(sanitizeText),
  social_links: z
    .object({
      linkedin: z.string().trim().max(300).optional().default(""),
      instagram: z.string().trim().max(300).optional().default(""),
      x: z.string().trim().max(300).optional().default(""),
      github: z.string().trim().max(300).optional().default(""),
    })
    .default({ linkedin: "", instagram: "", x: "", github: "" }),
  seo_title: z.string().trim().min(5).max(160).transform(sanitizeText),
  seo_description: z.string().trim().min(10).max(320).transform(sanitizeText),
  seo_keywords: z.array(z.string().trim().min(1).max(60)).default([]),
});
