export interface ServiceVisualMeta {
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryAlt?: string;
  eyebrow: string;
  headline: string;
}

export const SERVICE_VISUALS: Record<string, ServiceVisualMeta> = {
  "ai-business-automation": {
    image: "/images/studio/workspace-ai.jpg",
    imageAlt: "Studio workstation supporting AI workflow and business process automation",
    eyebrow: "01 / AI & Automation",
    headline: "Practical automation integrated into daily operations.",
  },
  "digital-marketing": {
    image: "/images/studio/working-office.jpg",
    imageAlt: "Digital marketing planning desk with campaign calendar and analytics tablet",
    eyebrow: "02 / Growth & Visibility",
    headline: "Structured SEO, Google Ads, social media management, and online promotions.",
  },
  "branding-creative-design": {
    image: "/images/studio/design-work.jpg",
    imageAlt: "Brand designer drafting layout systems with precision steel ruler on kraft paper",
    secondaryImage: "/images/studio/rawpixel-1.jpg",
    secondaryAlt: "Creative director reviewing printed visual identity proofs at studio monitor",
    eyebrow: "03 / Identity & Direction",
    headline: "Cohesive brand identities, promotional creatives, and visual presentations.",
  },
  "ecommerce-solutions": {
    image: "/images/studio/ecommerce-ceramics.jpg",
    imageAlt: "Curated storefront product presentation in natural light",
    eyebrow: "04 / Digital Flagships",
    headline: "Clean online shopping experiences built for clarity and ease of use.",
  },
  "web-mobile-app-development": {
    image: "/images/studio/web-mobile.jpg",
    imageAlt: "Software developer testing responsive web and mobile interfaces on oak desk",
    eyebrow: "05 / Web & Product Engineering",
    headline: "Custom business websites, web applications, and mobile experiences.",
  },
  "billing-business-software": {
    image: "/images/studio/billing-desk.jpg",
    imageAlt: "Clean studio operations workstation in warm oak and ivory",
    eyebrow: "06 / Business Software",
    headline: "Structured GST invoicing, POS counters, and operational inventory tools.",
  },
};

export const STUDIO_PHOTOGRAPHY = {
  heroPrimary: {
    src: "/images/studio/rawpixel-meeting.jpg",
    alt: "Senior digital strategist and designer collaborating over a project roadmap in a sunlit architectural studio",
  },
  companyIntro: {
    src: "/images/studio/branding-studio.jpg",
    alt: "Multidisciplinary creative and engineering team inside a bright modern studio",
  },
  processRoom: {
    src: "/images/studio/consultation-room.jpg",
    alt: "Bright modern architectural studio table arranged for client discovery workshops",
  },
  contactStudio: {
    src: "/images/studio/meeting-room.jpg",
    alt: "Sunlit client consultation conference room with hardwood floors and minimalist seating",
  },
  aboutCraft: {
    src: "/images/studio/rawpixel-4.jpg",
    alt: "Editorial project blueprint paper and ceramic cup on studio table",
  },
};
