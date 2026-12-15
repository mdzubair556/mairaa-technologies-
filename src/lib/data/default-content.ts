import type { IndustryItem, PricingTier, Project, ServiceItem, SiteSettings } from "@/types";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  id: 1,
  company_name: "MAIRAA TECHNOLOGIES",
  tagline: "Digital Studio & Engineering Company",
  company_email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "hello@mairaatechnologies.com",
  whatsapp_number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919000000000",
  phone_number: process.env.NEXT_PUBLIC_COMPANY_PHONE || "+91 90000 00000",
  company_address: "Tech Innovation Hub, Bengaluru, India — Serving Clients Globally",
  social_links: {
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    x: "https://x.com",
    github: "https://github.com",
  },
  seo_title: "MAIRAA TECHNOLOGIES | Digital Studio & Engineering Company",
  seo_description:
    "Mairaa Technologies is a Digital Studio & Engineering Company delivering Website Development, E-Commerce Development, Branding & Creative Design, Digital Marketing, Social Media Management, Online Promotions, SEO & Google Ads, and AI & Business Automation.",
  seo_keywords: [
    "Mairaa Technologies",
    "Website Development",
    "E-Commerce Development",
    "Branding & Creative Design",
    "Digital Marketing",
    "Social Media Management",
    "Online Promotions",
    "SEO & Google Ads",
    "AI & Business Automation",
  ],
};

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "svc-ai-automation",
    title: "AI & Business Automation",
    slug: "ai-business-automation",
    category: "Artificial Intelligence",
    short_description:
      "Autonomous AI chatbots, multi-step AI agents, and resilient API workflow automation engineered to eliminate operational friction.",
    full_description:
      "Mairaa Technologies designs and deploys pragmatic AI systems that connect directly with your CRMs, ERPs, support channels, and databases. From 24/7 conversational AI agents to automated back-office reporting pipelines, we help teams scale output without expanding overhead.",
    icon_name: "Bot",
    features: [
      "AI chatbot development",
      "AI agents",
      "Workflow automation",
      "Business process automation",
      "API integrations",
      "Intelligent reporting",
    ],
    benefits: [
      "Automate repetitive lead qualification, support triage, and internal approvals",
      "Integrate WhatsApp, email, CRM, and billing systems into one continuous pipeline",
      "Surface real-time executive insights with automated daily and weekly reporting",
      "Built with strict data privacy, human-in-the-loop guardrails, and audit logging",
    ],
    deliverables: [
      "Process & Automation Architecture Blueprint",
      "Custom Trained AI Chatbot / Agent Deployment",
      "API & Webhook Middleware Integration",
      "Executive Reporting Dashboard & Team Training",
    ],
    ideal_for: ["Startups", "Healthcare Clinics", "Real Estate", "E-Commerce", "SMEs"],
    faqs: [
      {
        question: "Can your AI chatbots integrate with WhatsApp and our existing CRM?",
        answer:
          "Yes. We connect AI conversational agents directly with WhatsApp Business APIs, HubSpot, Zoho, Salesforce, and custom PostgreSQL or REST backends.",
      },
      {
        question: "How do you prevent AI hallucinations in customer-facing workflows?",
        answer:
          "We use retrieval-augmented generation (RAG) anchored to your verified knowledge base, deterministic tool schemas, and confidence-based human handoff triggers.",
      },
      {
        question: "How long does a typical automation deployment take?",
        answer:
          "Focused chatbot and workflow automations typically launch within 2–4 weeks, while enterprise multi-system orchestration takes 4–8 weeks.",
      },
    ],
    is_published: true,
    display_order: 1,
  },
  {
    id: "svc-digital-marketing",
    title: "Digital Marketing",
    slug: "digital-marketing",
    category: "Growth & Performance",
    short_description:
      "Full-funnel SEO, Google Ads, Meta Ads, and social growth campaigns engineered for qualified leads and measurable return on ad spend.",
    full_description:
      "Growth requires precision—not guesswork. Our performance marketing specialists combine technical search optimization, high-intent Google & Meta advertising, and compelling content systems to turn digital attention into predictable revenue.",
    icon_name: "TrendingUp",
    features: [
      "Search Engine Optimization",
      "Google Ads",
      "Meta Ads",
      "Social Media Management",
      "Instagram Marketing",
      "Lead Generation",
      "Content Marketing",
      "Performance Marketing",
    ],
    benefits: [
      "Capture high-intent search demand with technical SEO and structured content authority",
      "Lower cost-per-lead via disciplined audience segmentation and creative A/B testing",
      "Align ad messaging with fast, high-converting dedicated landing pages",
      "Transparent monthly attribution reports tying spend directly to pipeline",
    ],
    deliverables: [
      "Technical SEO Audit & Keyword Roadmap",
      "Google & Meta Ads Campaign Architecture",
      "Monthly Content Calendar & Social Execution",
      "Conversion Tracking (GA4 / Pixels / Server-Side CAPI)",
    ],
    ideal_for: ["Retail", "Real Estate", "E-Commerce", "Healthcare", "Education"],
    faqs: [
      {
        question: "Do you handle both ad management and creative production?",
        answer:
          "Yes. Our performance team collaborates directly with our creative studio to produce ad copy, graphics, reels, and dedicated conversion landing pages.",
      },
      {
        question: "What budgets do you work with for Google and Meta Ads?",
        answer:
          "We structure scalable media plans for growing SMEs as well as multi-region corporate campaigns, optimizing spend efficiency from day one.",
      },
      {
        question: "How do you report campaign performance?",
        answer:
          "You receive clear metrics covering impressions, click-through rate, cost per qualified lead, conversion rate, and actionable next-month optimizations.",
      },
    ],
    is_published: true,
    display_order: 2,
  },
  {
    id: "svc-branding-design",
    title: "Branding & Creative Design",
    slug: "branding-creative-design",
    category: "Brand & Creative",
    short_description:
      "Iconic logo systems, comprehensive brand identities, promotional videos, reels editing, and cohesive creative campaigns.",
    full_description:
      "Your brand is the first impression of your engineering and reliability. Mairaa Technologies crafts memorable visual identities, motion-first promotional assets, and cohesive design systems that elevate emerging ventures and established enterprises alike.",
    icon_name: "Sparkles",
    features: [
      "Logo Design",
      "Brand Identity",
      "Graphic Design",
      "Promotional Videos",
      "Reels Editing",
      "Social Media Creatives",
      "Creative Campaigns",
    ],
    benefits: [
      "Stand out in crowded markets with bespoke typography, color systems, and visual language",
      "Accelerate social reach with high-retention promotional videos and dynamic reels",
      "Maintain effortless brand consistency across web, print, packaging, and digital ads",
      "Receive print-ready and web-optimized source files with full usage guidelines",
    ],
    deliverables: [
      "Primary & Secondary Logo Suite (Vector + SVG/PNG)",
      "Comprehensive Brand Identity & Typography Guide",
      "Social Media Kit & Campaign Templates",
      "Edited Promotional Reels & Motion Assets",
    ],
    ideal_for: ["Startups", "D2C Brands", "Corporate Rebrands", "Retail", "Hospitality"],
    faqs: [
      {
        question: "What files do we receive upon completing a Brand Identity project?",
        answer:
          "You receive editable vector files (SVG, AI/EPS), web-ready PNG/WebP exports, typography specifications, color codes, and a PDF brand book.",
      },
      {
        question: "Do you offer ongoing reels editing and social creative retainers?",
        answer:
          "Yes. Many clients pair our monthly social media creative retainers with digital marketing campaigns for maximum consistency.",
      },
    ],
    is_published: true,
    display_order: 3,
  },
  {
    id: "svc-ecommerce",
    title: "E-Commerce Solutions",
    slug: "ecommerce-solutions",
    category: "Commerce Engineering",
    short_description:
      "Fast, conversion-engineered online stores with custom shopping carts, payment gateway integrations, and real-time inventory sync.",
    full_description:
      "We build modern e-commerce ecosystems built for mobile shoppers and back-office efficiency. Whether launching a direct-to-consumer flagship or upgrading a complex multi-category catalog, our storefronts balance luxury UX with rock-solid order and inventory management.",
    icon_name: "ShoppingBag",
    features: [
      "E-Commerce Website Development",
      "Shopping Cart",
      "Payment Gateway Integration",
      "Product Management",
      "Order Management",
      "Inventory Integration",
      "Customer Management",
    ],
    benefits: [
      "Frictionless mobile-first browsing, instant search, and streamlined checkout flows",
      "Verified integration with Razorpay, Stripe, UPI, cards, and automated tax calculation",
      "Unified stock control, variant management, and automated order status alerts",
      "SEO-ready product architecture engineered for organic shopping visibility",
    ],
    deliverables: [
      "Custom Responsive Storefront & Product Catalog",
      "Secure Cart, Checkout & Payment Gateway Integration",
      "Admin Order, Inventory & Customer Portal",
      "Automated Email / WhatsApp Order Notifications",
    ],
    ideal_for: ["Retail Brands", "D2C Startups", "Wholesale Distributors", "Apparel & Electronics"],
    faqs: [
      {
        question: "Which payment gateways can you integrate?",
        answer:
          "We integrate Razorpay, Stripe, Cashfree, PayU, and international multi-currency processors with webhook signature verification.",
      },
      {
        question: "Can inventory sync with our offline store or billing software?",
        answer:
          "Yes. We can connect your online storefront directly to our Billing & POS system or external ERP APIs to keep stock synchronized.",
      },
    ],
    is_published: true,
    display_order: 4,
  },
  {
    id: "svc-web-mobile",
    title: "Web & Mobile App Development",
    slug: "web-mobile-app-development",
    category: "Software Engineering",
    short_description:
      "High-performance business websites, custom web applications, Android apps, scalable APIs, and managed cloud deployment.",
    full_description:
      "Our engineering team turns complex operational requirements into fast, accessible, and maintainable software. Using Next.js, TypeScript, modern cloud databases, and native/cross-platform Android toolchains, we ship products built to scale reliably.",
    icon_name: "Code2",
    features: [
      "Business Websites",
      "Corporate Websites",
      "Custom Web Applications",
      "Android Applications",
      "Responsive Web Design",
      "API Development",
      "Hosting and Deployment",
      "Maintenance and Support",
    ],
    benefits: [
      "Sub-second load speeds, technical SEO excellence, and WCAG-conscious accessibility",
      "Clean modular architecture with TypeScript safety and role-based security",
      "Dedicated Android mobile apps synced seamlessly with your cloud web platform",
      "End-to-end hosting, SSL, CI/CD pipelines, and continuous post-launch support",
    ],
    deliverables: [
      "UI/UX Wireframes & Interactive Design System",
      "Production Web Application and/or Android App",
      "Documented REST/RPC API & PostgreSQL Database",
      "Cloud Deployment, Monitoring & Maintenance Plan",
    ],
    ideal_for: ["Corporate Enterprises", "Startups", "SaaS Founders", "Education", "Healthcare"],
    faqs: [
      {
        question: "What tech stack do you primarily build with?",
        answer:
          "We build modern web platforms with Next.js, React, TypeScript, Tailwind CSS, and PostgreSQL/Supabase, alongside Kotlin/React Native for Android apps.",
      },
      {
        question: "Do we retain full ownership of source code and infrastructure?",
        answer:
          "Yes. Upon final milestone completion, you retain full ownership of your custom source code, repositories, and cloud accounts.",
      },
    ],
    is_published: true,
    display_order: 5,
  },
  {
    id: "svc-billing-software",
    title: "Billing & Business Software",
    slug: "billing-business-software",
    category: "Enterprise Software",
    short_description:
      "Custom GST billing software, fast POS terminals, invoice management, inventory control, and executive financial reporting.",
    full_description:
      "Generic spreadsheets break as businesses grow. Mairaa Technologies builds reliable GST billing systems, retail POS software, purchase/sales trackers, and custom operational ERPs tailored to your exact tax rules, branches, and workflows.",
    icon_name: "Receipt",
    features: [
      "GST Billing Software",
      "POS Systems",
      "Invoice Management",
      "Inventory Management",
      "Sales and Purchase Tracking",
      "Business Reporting",
      "Custom Business Software",
    ],
    benefits: [
      "Generate GST-compliant thermal or A4 PDF invoices in seconds with HSN/SAC automation",
      "Track real-time stock levels, low-inventory alerts, supplier ledgers, and margins",
      "Support multi-branch counters with role-based staff permissions and audit logs",
      "Export clean accounting summaries ready for CA filing and strategic decisions",
    ],
    deliverables: [
      "GST Invoicing & Thermal/A4 Print Templates",
      "POS Counter Interface with Barcode Support",
      "Inventory, Supplier & Customer Ledger Module",
      "Sales, Tax & Profit/Loss Reporting Suite",
    ],
    ideal_for: ["Retail Stores", "Supermarkets", "Wholesale Traders", "Pharmacies", "Manufacturing"],
    faqs: [
      {
        question: "Does your billing software support CGST, SGST, IGST, and HSN codes?",
        answer:
          "Yes. Tax rules are automatically calculated based on product HSN/SAC codes and intra-state vs inter-state billing destinations.",
      },
      {
        question: "Can the software be customized to our unique industry workflow?",
        answer:
          "Absolutely. Unlike rigid off-the-shelf tools, we customize fields, approval flows, and reports around how your business operates.",
      },
    ],
    is_published: true,
    display_order: 6,
  },
];

export const DEFAULT_PROJECTS: Project[] = [
  {
    id: "proj-zaaluxe",
    title: "ZaaLuxe",
    slug: "zaaluxe-ecommerce",
    category: "E-Commerce / Website Development",
    short_description:
      "Designed and developed the ZaaLuxe e-commerce website with a refined, user-friendly online shopping experience.",
    full_description:
      "Mairaa Technologies designed and developed the ZaaLuxe website from the ground up, creating an attractive, structured, and easy-to-navigate online shopping experience tailored to the brand.",
    image_url: "/images/projects/zaaluxe-website.png",
    technologies: ["E-Commerce Development", "Website Design", "User-Friendly UI", "Responsive Storefront"],
    live_url: "https://gongadi.vercel.app",
    is_demo: false,
    is_featured: true,
    is_published: true,
    display_order: 1,
    status: "completed",
    deliverables: [
      "Designed and developed the ZaaLuxe website.",
      "Created a professional online shopping experience.",
      "Developed an attractive and user-friendly interface.",
    ],
  },
  {
    id: "proj-raithumithra",
    title: "RaithuMithra Borewells",
    slug: "raithumithra-borewells",
    category: "Business Website Development",
    short_description:
      "Designed and developed a structured business website presenting RaithuMithra Borewells' services and company information.",
    full_description:
      "Mairaa Technologies built a dedicated digital presence for RaithuMithra Borewells, organizing its core services and business details into a clear, trustworthy website for prospective customers.",
    image_url: "/images/projects/raithumithra-live-showcase.png",
    technologies: ["Business Website", "Structured Content", "Responsive Layout", "Customer Enquiry Flow"],
    live_url: "https://www.raithumithraborwells.in/",
    is_demo: false,
    is_featured: true,
    is_published: true,
    display_order: 2,
    status: "completed",
    deliverables: [
      "Designed and developed a website for RaithuMithra Borewells.",
      "Created a professional digital presence for the business.",
      "Presented its services and business information through a structured website.",
    ],
  },
  {
    id: "proj-rudraksha-collections",
    title: "Rudraksha Collections",
    slug: "rudraksha-collections",
    category: "Website Development",
    short_description:
      "Created a tailored men's clothing showcase website highlighting Rudraksha Collections' apparel range and retail identity.",
    full_description:
      "Mairaa Technologies created the Rudraksha Collections website to establish an attractive digital presence for the men's wear business, featuring a clean interface built to showcase its clothing collection.",
    image_url: "/images/projects/rudraksha-live-showcase.png",
    technologies: ["Website Development", "Collection Showcase", "Brand Presentation", "Mobile-Ready UI"],
    live_url: "https://rudraksha-collections.vercel.app/",
    is_demo: false,
    is_featured: true,
    is_published: true,
    display_order: 3,
    status: "completed",
    deliverables: [
      "Created a website for Rudraksha Collections.",
      "Developed an attractive digital presence for the men's clothing business.",
      "Designed a professional interface to showcase its collection and business.",
    ],
  },
  {
    id: "proj-brand-identity-promotions",
    title: "Brand Identity & Promotions",
    slug: "brand-identity-and-promotions",
    category: "Branding and Digital Promotions",
    short_description:
      "Completed brand identity systems, promotional designs, and marketing creatives across two distinct client brands.",
    full_description:
      "Mairaa Technologies delivered dedicated branding, promotional materials, and digital brand presentations for two separate client engagements—Blue Spring (Natural Water Purifier) and Vardhan Technologies.",
    image_url: "/images/projects/branding-clients-placeholder.svg",
    technologies: ["Brand Identity", "Promotional Designs", "Marketing Creatives", "Digital Brand Presentation"],
    live_url: null,
    is_demo: false,
    is_featured: true,
    is_published: true,
    display_order: 4,
    status: "completed",
    deliverables: [
      "Branding for two separately identifiable clients.",
      "Creative branding materials.",
      "Promotional designs and marketing creatives.",
      "Digital brand presentation.",
    ],
    client_brands: [
      {
        label: "Blue Spring",
        logo: "/images/projects/blue-spring-logo.png",
        note: "Natural Water Purifier brand identity, circular emblem, and promotional creatives.",
      },
      {
        label: "Vardhan Technologies",
        logo: "/images/projects/vardhan-technologies-logo.png",
        note: "Brand identity, circular metallic emblem design, and promotional brand creatives.",
      },
    ],
  },
  {
    id: "proj-splendid70",
    title: "SPLENDID70 Apartments",
    slug: "splendid70-apartments",
    category: "Real Estate Digital Marketing",
    short_description:
      "Executed digital marketing, online promotional activities, and creative campaign content for SPLENDID70 Apartments.",
    full_description:
      "Mairaa Technologies handled digital marketing and online brand promotion for SPLENDID70 Apartments, producing creative marketing content and promotional campaigns tailored to residential homebuyers.",
    image_url: "/images/projects/splendid70-logo.png",
    technologies: ["Digital Marketing", "Online Promotions", "Creative Content", "Social Media"],
    live_url: null,
    is_demo: false,
    is_featured: true,
    is_published: true,
    display_order: 5,
    status: "completed",
    deliverables: [
      "Digital marketing for SPLENDID70 Apartments.",
      "Online promotional activities.",
      "Creative marketing content.",
      "Digital brand promotion.",
    ],
  },
  {
    id: "proj-kinetic-ev",
    title: "Kinetic EV",
    slug: "kinetic-ev-digital-promotion",
    category: "Automotive / Digital Promotion",
    short_description:
      "Ongoing digital promotion, creative marketing content, and online brand visibility work for the Kinetic EV business.",
    full_description:
      "Currently underway at Mairaa Technologies: ongoing digital promotion and creative marketing activities designed to build consistent online brand visibility for Kinetic EV.",
    image_url: "/images/projects/kinetic-ev-logo.png",
    technologies: ["Ongoing Promotion", "Creative Marketing", "Online Brand Visibility", "Social Media"],
    live_url: null,
    is_demo: false,
    is_featured: true,
    is_published: true,
    display_order: 6,
    status: "ongoing",
    deliverables: [
      "Digital promotion for the electric vehicle business.",
      "Promotional content and creative marketing.",
      "Online brand visibility activities.",
    ],
  },
  {
    id: "proj-kelsonclassico",
    title: "Kelson Classico (Men's Wear)",
    slug: "kelsonclassico-mens-wear",
    category: "Website Development",
    short_description:
      "Designed and developed a dedicated men's wear showcase website presenting Kelson Classico's apparel collection and brand identity.",
    full_description:
      "Mairaa Technologies built a tailored digital storefront and brand presentation for Kelson Classico (Men's Wear), showcasing its menswear collections through a structured, mobile-ready interface.",
    image_url: "/images/projects/kelsonclassico-logo.png",
    technologies: ["Website Development", "Men's Wear Showcase", "Brand Presentation", "Mobile-Ready UI"],
    live_url: null,
    is_demo: false,
    is_featured: true,
    is_published: true,
    display_order: 7,
    status: "completed",
    deliverables: [
      "Designed and developed a website for Kelson Classico (Men's Wear).",
      "Created a clean digital showcase for its menswear collection.",
      "Structured brand presentation and customer enquiry flow.",
    ],
  },
];

export const INDUSTRIES_DATA: IndustryItem[] = [
  {
    id: "ind-healthcare",
    name: "Healthcare",
    slug: "healthcare",
    summary:
      "HIPAA-conscious patient portals, AI appointment triage, automated WhatsApp reminders, and clinic billing systems.",
    challenges: [
      "High patient drop-off from manual phone-based appointment scheduling",
      "Fragmented clinic billing, lab records, and follow-up reminders",
    ],
    solutions: [
      "24/7 AI patient booking & FAQ assistant integrated with doctor calendars",
      "Automated appointment confirmations, pharmacy/clinic GST billing, and patient portals",
    ],
    recommended_services: ["AI & Business Automation", "Web & Mobile App Development", "Billing & Business Software"],
    icon_name: "HeartPulse",
  },
  {
    id: "ind-education",
    name: "Education",
    slug: "education",
    summary:
      "Digital admissions funnels, learning portals, fee management software, and targeted student enrollment marketing.",
    challenges: [
      "Slow manual enquiry follow-ups during peak admission cycles",
      "Disconnected website presence, fee tracking, and student communication",
    ],
    solutions: [
      "Automated admissions CRM & AI counsellor chat with instant brochure delivery",
      "Custom institutional web portals, fee invoicing, and Meta/Google lead campaigns",
    ],
    recommended_services: ["Digital Marketing", "Web & Mobile App Development", "AI & Business Automation"],
    icon_name: "GraduationCap",
  },
  {
    id: "ind-retail",
    name: "Retail",
    slug: "retail",
    summary:
      "High-speed POS billing, multi-branch inventory intelligence, loyalty campaigns, and omnichannel online expansion.",
    challenges: [
      "Long checkout queues and inaccurate stock counts across store branches",
      "Lack of repeat customer engagement after in-store purchases",
    ],
    solutions: [
      "Barcode-ready GST POS terminal with live branch inventory synchronization",
      "Automated WhatsApp digital receipts, loyalty offers, and hyperlocal social ads",
    ],
    recommended_services: ["Billing & Business Software", "E-Commerce Solutions", "Digital Marketing"],
    icon_name: "Store",
  },
  {
    id: "ind-ecommerce",
    name: "E-Commerce",
    slug: "ecommerce",
    summary:
      "Custom high-speed storefronts, automated abandoned-cart recovery, payment orchestration, and performance ROAS scaling.",
    challenges: [
      "Slow mobile storefronts causing cart abandonment and high ad CPA",
      "Manual reconciliation between storefront orders, inventory, and accounting",
    ],
    solutions: [
      "Sub-second Next.js D2C storefronts with frictionless UPI/card/Stripe checkouts",
      "AI shopping assistants paired with Meta/Google performance ad campaigns",
    ],
    recommended_services: ["E-Commerce Solutions", "Digital Marketing", "AI & Business Automation"],
    icon_name: "ShoppingCart",
  },
  {
    id: "ind-real-estate",
    name: "Real Estate",
    slug: "real-estate",
    summary:
      "Lead-capturing property showcases, AI site-visit qualifiers, automated broker workflows, and cinematic reels.",
    challenges: [
      "Unqualified property enquiries consuming sales team hours",
      "Low visual differentiation on digital property listings",
    ],
    solutions: [
      "AI property concierge qualifying budget, location, and booking site visits 24/7",
      "Luxury project microsites, drone/reels creative campaigns, and targeted Meta Ads",
    ],
    recommended_services: ["Digital Marketing", "Branding & Creative Design", "AI & Business Automation"],
    icon_name: "Building2",
  },
  {
    id: "ind-finance",
    name: "Finance",
    slug: "finance",
    summary:
      "Secure client dashboards, automated document workflows, compliant lead pipelines, and enterprise reporting tools.",
    challenges: [
      "Manual client onboarding, document chasing, and spreadsheet reporting",
      "Strict security expectations across client-facing digital touchpoints",
    ],
    solutions: [
      "Role-based client portals with encrypted storage and audit logging",
      "Automated invoice reconciliation, executive BI dashboards, and authority branding",
    ],
    recommended_services: ["Web & Mobile App Development", "Billing & Business Software", "AI & Business Automation"],
    icon_name: "Landmark",
  },
  {
    id: "ind-manufacturing",
    name: "Manufacturing",
    slug: "manufacturing",
    summary:
      "B2B distributor portals, raw-material and dispatch tracking, GST invoicing, and automated quote workflows.",
    challenges: [
      "Opaque order status between factory floor, dealers, and finance teams",
      "Slow manual quotation and purchase order processing",
    ],
    solutions: [
      "Custom B2B dealer portal with real-time stock, purchase, and GST billing workflows",
      "Automated RFQ intake and executive production/sales reporting",
    ],
    recommended_services: ["Billing & Business Software", "Web & Mobile App Development", "AI & Business Automation"],
    icon_name: "Factory",
  },
  {
    id: "ind-startups",
    name: "Startups",
    slug: "startups",
    summary:
      "Rapid MVP engineering, memorable launch branding, AI-native product features, and scalable go-to-market systems.",
    challenges: [
      "Need to ship a credible, investor-ready product quickly without technical debt",
      "Balancing product engineering with brand identity and initial user acquisition",
    ],
    solutions: [
      "End-to-end MVP architecture in Next.js, TypeScript, Android, and Supabase",
      "Complete launch brand kit, promotional reels, and early traction campaigns",
    ],
    recommended_services: ["Web & Mobile App Development", "Branding & Creative Design", "AI & Business Automation"],
    icon_name: "Rocket",
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "tier-launch",
    name: "Launch Foundation",
    subtitle: "Ideal for startups & growing businesses establishing a premium digital footprint.",
    monthlyPrice: "$950",
    projectPrice: "$1,800",
    features: [
      "Custom Responsive Website (Up to 8 Pages)",
      "Modern Brand Identity & UI Design System",
      "Technical SEO & Metadata Optimization",
      "Contact Form + WhatsApp Enquiry Integration",
      "Mobile & Core Web Vitals Optimization",
      "30 Days Post-Launch Support",
    ],
    ctaLabel: "Start with Launch",
  },
  {
    id: "tier-growth",
    name: "Growth & Automation",
    subtitle: "Designed for scaling companies combining software, AI workflows, and acquisition.",
    monthlyPrice: "$2,200",
    projectPrice: "$4,500",
    highlighted: true,
    features: [
      "Full-Stack Web App / E-Commerce Platform",
      "AI Chatbot & CRM Workflow Automation",
      "Admin Dashboard & Supabase Database Setup",
      "Payment Gateway or GST Billing Integration",
      "Google & Meta Performance Funnel Setup",
      "90 Days Priority Engineering SLA",
    ],
    ctaLabel: "Scale with Growth",
  },
  {
    id: "tier-enterprise",
    name: "Enterprise Transformation",
    subtitle: "Bespoke multi-platform architecture, custom AI agents, and dedicated squads.",
    monthlyPrice: "Custom",
    projectPrice: "Custom",
    features: [
      "Custom Web + Android Mobile Applications",
      "Multi-Branch Billing, POS & ERP Software",
      "Private AI Agents & Deep API Orchestration",
      "Role-Based Access Control & Audit Logging",
      "Full Creative & Performance Retainer Option",
      "Dedicated Architect & 24/7 SLA Support",
    ],
    ctaLabel: "Request Enterprise Proposal",
  },
];
