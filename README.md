# MAIRAA TECHNOLOGIES — Official Digital Platform

> **"We Build. We Automate. We Elevate."**

A production-ready corporate website, service platform, interactive 3D showcase, lead capture system, and role-protected Admin Dashboard built for **Mairaa Technologies** using Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Three.js, and Supabase.

---

## Key Features

### Public Experience
- **Futuristic Dark Design System**: `#08090D` primary deep-black canvas, `#11131A` glassmorphic surfaces, electric violet (`#8B5CF6`) and electric blue (`#3B82F6`) accents.
- **Interactive 3D Hero Sculpture**: Built with Three.js (crystalline icosahedron, orbital rings, floating geometric satellites, GPU particle field, mouse parallax, mobile optimization, IntersectionObserver pause-on-scroll, and WebGL-unsupported / reduced-motion static fallback).
- **10 Complete Pages**:
  - `/` — Homepage (Hero, Company Intro, 6 Services, Why Choose Us, Featured Demo Projects, 6-Step Process, 8 Industries, CTA, Footer)
  - `/about` — Mission, Vision, Engineering Principles, Target Partners
  - `/services` — All 6 core practice areas
  - `/services/[slug]` — Individual service detail pages with capabilities, benefits, deliverables, FAQs, and pre-selected enquiry CTAs
  - `/portfolio` — Filterable & searchable project gallery with architecture modal and explicit demonstration build labels
  - `/industries` — Dedicated solutions for Healthcare, Education, Retail, E-Commerce, Real Estate, Finance, Manufacturing, and Startups
  - `/pricing` — Project vs Monthly Growth Retainer tiers
  - `/contact` — Validated enquiry form with spam protection (honeypot, timing check, arithmetic verification, IP-hashed rate limiting) + Supabase persistence
  - `/privacy-policy` & `/terms-and-conditions` — Legal pages
  - `/admin/login` & `/admin/dashboard` — Protected Admin Console
- **WhatsApp Integration**: Configurable floating WhatsApp enquiry button and pre-filled enquiry links across mobile and desktop.
- **SEO & Security**: Dynamic metadata, Open Graph, JSON-LD Organization schema, `sitemap.xml`, `robots.txt`, security headers, Zod server-side validation, and Row Level Security (RLS).

### Admin Dashboard (`/admin/dashboard`)
Protected server-side by Supabase Auth + `profiles.role === 'admin'` verification:
1. **Overview** — Enquiry & content KPIs + activity log feed
2. **Leads Management** — Search, filter by status/service, update status (`new`, `contacted`, `qualified`, `converted`, `archived`), delete with confirmation
3. **Project Management** — Create, edit, delete, upload images to Supabase Storage, toggle demo/featured/published states
4. **Services Management** — Add, edit, categorize, and control service visibility
5. **Testimonials Management** — Add, publish/unpublish, and delete verified client feedback
6. **Media Management** — Upload JPEG/PNG/WebP/SVG assets to Supabase Storage `media` bucket, copy URLs, delete files
7. **Analytics** — Conversion rate, service demand breakdown, project counts
8. **Website Settings** — Update email, WhatsApp number, phone, address, social links, and SEO metadata
9. **Admin Profile** — Update display name and password
10. **Logout** — Secure session sign-out

---

## Project Structure

```text
mairaa-technologies/
├── public/images/projects/     # Demonstration project vector illustrations
├── src/
│   ├── app/                    # Next.js App Router pages & API route handlers
│   │   ├── about/
│   │   ├── admin/              # /admin, /admin/login, /admin/dashboard
│   │   ├── api/                # /api/leads & /api/admin/*
│   │   ├── contact/
│   │   ├── industries/
│   │   ├── portfolio/
│   │   ├── pricing/
│   │   ├── privacy-policy/
│   │   ├── services/[slug]/
│   │   └── terms-and-conditions/
│   ├── components/             # Modular UI, 3D canvas, animations, and admin managers
│   ├── lib/
│   │   ├── data/               # Default fallback service/project catalog
│   │   ├── security/           # Rate limiting & IP hashing
│   │   ├── supabase/           # Browser, SSR, Service-Role clients & auth guard
│   │   └── validations/        # Zod schemas & text sanitization
│   └── types/                  # Shared TypeScript interfaces
├── supabase/
│   ├── migrations/001_initial_schema.sql
│   └── seed.sql
├── .env.example
└── package.json
```

---

## Local Development Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Update `.env.local` with your Supabase project credentials and placeholder/verified contact details:
```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_WHATSAPP_NUMBER=919000000000
NEXT_PUBLIC_COMPANY_EMAIL=hello@mairaatechnologies.com
NEXT_PUBLIC_COMPANY_PHONE=+91 90000 00000

NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
RATE_LIMIT_SALT=replace-with-random-32-character-secret
```
> **Security Note:** Never expose `SUPABASE_SERVICE_ROLE_KEY` in client-side code or commit `.env.local`.

### 3. Run Supabase SQL Migration & Seed Data
In your Supabase Dashboard → **SQL Editor**:
1. Run `supabase/migrations/001_initial_schema.sql` to create all 7 tables (`profiles`, `leads`, `projects`, `services`, `testimonials`, `site_settings`, `activity_logs`), indexes, triggers, RLS policies, and the `media` storage bucket.
2. Run `supabase/seed.sql` to populate initial `site_settings`, the 6 core services, and clearly marked demonstration projects.

### 4. Create an Admin Account
1. In **Supabase Dashboard → Authentication → Users**, invite or create your administrator user (email + password).
2. In **SQL Editor**, promote that user to `admin`:
```sql
UPDATE public.profiles
SET role = 'admin', full_name = 'Mairaa Admin'
WHERE email = 'your-admin-email@example.com';
```
3. Visit `http://localhost:3000/admin/login` and sign in.

### 5. Start the Development Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

---

## Production Build & Verification
```bash
npm run lint
npm run build
npm start
```

---

## Deploying to Vercel & GitHub

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial Mairaa Technologies platform"
   git branch -M main
   git remote add origin https://github.com/<your-org>/mairaa-technologies.git
   git push -u origin main
   ```
2. **Deploy on Vercel**:
   - Import the GitHub repository in **Vercel → New Project**.
   - Keep Framework Preset as **Next.js**.
   - Add all environment variables from `.env.example` under **Project Settings → Environment Variables** (set `NEXT_PUBLIC_SITE_URL` to your production domain).
   - Deploy and verify `/`, `/services`, `/contact`, and `/admin/login`.
