-- ============================================================================
-- MAIRAA TECHNOLOGIES - INITIAL SEED DATA
-- Safe, idempotent seed data for site_settings, services, and demonstration projects.
-- Note: Demonstration projects are explicitly flagged with is_demo = true.
-- Note: No fabricated client testimonials are seeded by default.
-- ============================================================================

INSERT INTO public.site_settings (
  id,
  company_name,
  tagline,
  company_email,
  whatsapp_number,
  phone_number,
  company_address,
  social_links,
  seo_title,
  seo_description,
  seo_keywords
)
VALUES (
  1,
  'MAIRAA TECHNOLOGIES',
  'We Build. We Automate. We Elevate.',
  'hello@mairaatechnologies.com',
  '919000000000',
  '+91 90000 00000',
  'Tech Innovation Hub, Bengaluru, India — Global Digital Operations',
  '{
    "linkedin": "https://linkedin.com",
    "instagram": "https://instagram.com",
    "x": "https://x.com",
    "github": "https://github.com"
  }'::jsonb,
  'MAIRAA TECHNOLOGIES | We Build. We Automate. We Elevate.',
  'Mairaa Technologies is an international technology and digital transformation agency specializing in AI automation, custom software, digital marketing, creative branding, e-commerce, and billing software.',
  ARRAY[
    'Mairaa Technologies',
    'AI Business Automation',
    'Custom Software Development',
    'Digital Marketing Agency',
    'Branding and Creative Design',
    'E-Commerce Solutions',
    'GST Billing Software'
  ]
)
ON CONFLICT (id) DO NOTHING;

-- Seed Core 6 Services
INSERT INTO public.services (
  title,
  slug,
  category,
  short_description,
  full_description,
  icon_name,
  features,
  benefits,
  faqs,
  is_published,
  display_order
)
VALUES
(
  'AI & Business Automation',
  'ai-business-automation',
  'Artificial Intelligence',
  'Deploy autonomous AI agents, intelligent chatbots, and end-to-end workflow automation that eliminate manual bottlenecks.',
  'We architect practical, production-grade AI systems and workflow pipelines tailored to your operations—connecting CRMs, ERPs, support channels, and analytics into unified automated workflows.',
  'Bot',
  ARRAY[
    'AI chatbot development',
    'AI agents',
    'Workflow automation',
    'Business process automation',
    'API integrations',
    'Intelligent reporting'
  ],
  ARRAY[
    'Reduce repetitive manual operations across support, sales, and back-office teams',
    '24/7 instant customer qualification and multilingual query resolution',
    'Real-time executive reporting powered by live operational data'
  ],
  '[
    {"question": "Can AI agents integrate with our existing CRM and WhatsApp?", "answer": "Yes. We build custom API connectors and webhook pipelines to integrate seamlessly with HubSpot, Zoho, Salesforce, WhatsApp Business API, and internal databases."},
    {"question": "How do you ensure data privacy with AI automation?", "answer": "We enforce strict role-based access controls, zero-retention enterprise API endpoints where required, and encrypted data pipelines."}
  ]'::jsonb,
  TRUE,
  1
),
(
  'Digital Marketing',
  'digital-marketing',
  'Growth & Marketing',
  'Data-driven SEO, Meta & Google Ads, and conversion-focused performance campaigns engineered for measurable ROI.',
  'Our performance marketing team combines technical SEO, paid media precision, and creative experimentation to turn digital attention into qualified pipeline and predictable revenue growth.',
  'TrendingUp',
  ARRAY[
    'Search Engine Optimization',
    'Google Ads',
    'Meta Ads',
    'Social Media Management',
    'Instagram Marketing',
    'Lead Generation',
    'Content Marketing',
    'Performance Marketing'
  ],
  ARRAY[
    'Lower customer acquisition cost through continuous A/B creative and funnel testing',
    'High-intent organic visibility across competitive search terms',
    'Transparent attribution dashboards tracking cost-per-lead and ROAS'
  ],
  '[
    {"question": "How soon can we expect measurable results from digital marketing?", "answer": "Paid search and Meta campaigns typically generate initial lead data within 2–3 weeks, while technical SEO and content authority compound over 3–6 months."},
    {"question": "Do you manage both ad creatives and landing pages?", "answer": "Yes. We handle full-funnel execution including ad copy, visual creatives, audience targeting, and high-converting landing pages."}
  ]'::jsonb,
  TRUE,
  2
),
(
  'Branding & Creative Design',
  'branding-creative-design',
  'Brand & Creative',
  'Distinctive visual identities, logo systems, motion reels, and high-impact brand campaigns built to command authority.',
  'We craft cohesive brand ecosystems—from foundational visual identities and typography systems to scroll-stopping promotional videos and social media creative suites.',
  'Sparkles',
  ARRAY[
    'Logo Design',
    'Brand Identity',
    'Graphic Design',
    'Promotional Videos',
    'Reels Editing',
    'Social Media Creatives',
    'Creative Campaigns'
  ],
  ARRAY[
    'Establish immediate credibility and category differentiation',
    'Consistent visual language across web, print, packaging, and social platforms',
    'High-retention short-form video reels tailored for modern algorithms'
  ],
  '[
    {"question": "What is included in a complete Brand Identity package?", "answer": "Primary and secondary logo marks, color and typography specifications, brand guidelines, social media templates, and launch creative assets."}
  ]'::jsonb,
  TRUE,
  3
),
(
  'E-Commerce Solutions',
  'ecommerce-solutions',
  'Commerce Engineering',
  'High-converting online storefronts with seamless checkout, payment gateways, inventory sync, and order automation.',
  'From boutique D2C brands to multi-category retail catalogs, we engineer fast, secure e-commerce experiences optimized for mobile conversion and operational clarity.',
  'ShoppingBag',
  ARRAY[
    'E-Commerce Website Development',
    'Shopping Cart',
    'Payment Gateway Integration',
    'Product Management',
    'Order Management',
    'Inventory Integration',
    'Customer Management'
  ],
  ARRAY[
    'Sub-second storefront performance designed to maximize mobile checkout completion',
    'Unified inventory, invoicing, and shipping status synchronization',
    'Support for Razorpay, Stripe, UPI, cards, and multi-currency checkouts'
  ],
  '[
    {"question": "Which payment gateways can you integrate?", "answer": "We integrate Razorpay, Stripe, PayU, Cashfree, and custom bank gateways with full webhook order verification."}
  ]'::jsonb,
  TRUE,
  4
),
(
  'Web & Mobile App Development',
  'web-mobile-app-development',
  'Software Engineering',
  'Scalable web applications, corporate platforms, Android apps, and resilient cloud APIs built with modern architectures.',
  'We engineer production software from the ground up—combining clean UI/UX architecture, TypeScript/Next.js web applications, native/cross-platform Android apps, and hardened cloud deployments.',
  'Code2',
  ARRAY[
    'Business Websites',
    'Corporate Websites',
    'Custom Web Applications',
    'Android Applications',
    'Responsive Web Design',
    'API Development',
    'Hosting and Deployment',
    'Maintenance and Support'
  ],
  ARRAY[
    'Modern, maintainable codebases engineered for speed, SEO, and security',
    'Seamless multi-device responsiveness across mobile, tablet, and desktop',
    'Dedicated post-launch SLA monitoring, backups, and iterative enhancements'
  ],
  '[
    {"question": "Do you handle cloud hosting, domain setup, and ongoing maintenance?", "answer": "Yes. We manage end-to-end deployment on Vercel, AWS, or managed cloud infrastructure along with uptime monitoring and security updates."}
  ]'::jsonb,
  TRUE,
  5
),
(
  'Billing & Business Software',
  'billing-business-software',
  'Enterprise Software',
  'GST-compliant billing, POS terminals, inventory control, and real-time financial reporting tailored to your business.',
  'Eliminate spreadsheet chaos with custom GST billing software, fast POS workflows, automated invoice tracking, and role-based branch reporting built for retail, wholesale, and service enterprises.',
  'Receipt',
  ARRAY[
    'GST Billing Software',
    'POS Systems',
    'Invoice Management',
    'Inventory Management',
    'Sales and Purchase Tracking',
    'Business Reporting',
    'Custom Business Software'
  ],
  ARRAY[
    'Accurate GST tax calculation, HSN/SAC support, and instant PDF/thermal invoice generation',
    'Live stock alerts, batch/supplier tracking, and multi-warehouse visibility',
    'Custom permissions and audit trails tailored to your exact accounting workflow'
  ],
  '[
    {"question": "Can the billing software work for multi-branch retail or wholesale operations?", "answer": "Yes. Our architecture supports multi-branch inventory, centralized reporting, role-based staff access, and custom invoice templates."}
  ]'::jsonb,
  TRUE,
  6
)
ON CONFLICT (slug) DO NOTHING;

-- Seed Demonstration Projects (Explicitly marked as Demonstration Builds)
INSERT INTO public.projects (
  title,
  slug,
  category,
  short_description,
  full_description,
  image_url,
  technologies,
  is_demo,
  is_featured,
  is_published,
  display_order
)
VALUES
(
  'NexaFlow AI Support & CRM Suite',
  'nexaflow-ai-support-crm',
  'AI & Business Automation',
  'Demonstration Build: Omnichannel AI triage agent with automated ticket routing, WhatsApp sync, and live SLA analytics.',
  'A reference architecture built by Mairaa Technologies demonstrating autonomous customer support triage, structured intent extraction, CRM lead enrichment, and executive SLA dashboards.',
  '/images/projects/project-ai-suite.svg',
  ARRAY['Next.js', 'TypeScript', 'OpenAI API', 'Supabase', 'Webhook Pipelines'],
  TRUE,
  TRUE,
  TRUE,
  1
),
(
  'Veloce Commerce D2C Engine',
  'veloce-commerce-d2c-engine',
  'E-Commerce Solutions',
  'Demonstration Build: High-speed headless e-commerce storefront with instant cart drawer, Razorpay/Stripe checkout, and inventory sync.',
  'A reference D2C storefront blueprint showcasing sub-second product filtering, variant stock locking, multi-gateway payments, and automated order dispatch notifications.',
  '/images/projects/project-ecommerce.svg',
  ARRAY['Next.js App Router', 'Tailwind CSS', 'Stripe', 'PostgreSQL', 'Edge Caching'],
  TRUE,
  TRUE,
  TRUE,
  2
),
(
  'LedgerPulse GST & POS Terminal',
  'ledgerpulse-gst-pos',
  'Billing & Business Software',
  'Demonstration Build: Cloud-connected GST invoicing, barcode POS billing, supplier ledger, and multi-branch stock intelligence.',
  'A demonstration enterprise billing and inventory management suite engineered for fast retail checkout, automated GST tax summaries, and real-time purchase/sales reconciliation.',
  '/images/projects/project-billing.svg',
  ARRAY['React', 'TypeScript', 'Supabase RLS', 'PDF Engine', 'Recharts'],
  TRUE,
  TRUE,
  TRUE,
  3
),
(
  'AetherCare Patient Portal & Booking',
  'aethercare-patient-portal',
  'Web & Mobile App Development',
  'Demonstration Build: Responsive healthcare appointment platform with automated reminders, doctor schedules, and digital records.',
  'A reference digital health platform illustrating role-based clinic scheduling, patient onboarding flows, and encrypted appointment management.',
  '/images/projects/project-healthcare.svg',
  ARRAY['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS', 'Framer Motion'],
  TRUE,
  TRUE,
  TRUE,
  4
),
(
  'Kinetix Brand Identity & Launch System',
  'kinetix-brand-identity',
  'Branding & Creative Design',
  'Demonstration Build: Futuristic visual identity system, motion design language, and high-conversion social campaign architecture.',
  'A conceptual creative direction showcase featuring modular grid layouts, dark-mode design tokens, promotional reel storyboards, and cohesive digital brand guidelines.',
  '/images/projects/project-branding.svg',
  ARRAY['Brand Systems', 'Motion Graphics', 'Figma', 'Design Tokens', 'Campaign Creative'],
  TRUE,
  FALSE,
  TRUE,
  5
),
(
  'ElevateGrowth Performance Hub',
  'elevategrowth-performance-hub',
  'Digital Marketing',
  'Demonstration Build: Full-funnel lead attribution dashboard uniting Google Ads, Meta Ads, and organic SEO conversion tracking.',
  'A reference marketing intelligence showcase uniting campaign analytics, landing page conversion funnels, and automated CRM lead scoring.',
  '/images/projects/project-marketing.svg',
  ARRAY['GA4', 'Meta Conversions API', 'Google Ads', 'Technical SEO', 'Next.js'],
  TRUE,
  FALSE,
  TRUE,
  6
)
ON CONFLICT (slug) DO NOTHING;
