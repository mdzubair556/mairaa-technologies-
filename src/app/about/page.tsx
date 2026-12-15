import type { Metadata } from "next";
import { ArrowRight, CheckCircle2, Compass, Cpu, Layers, Shield } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { CTASection } from "@/components/home/CTASection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { PublicShell } from "@/components/layout/PublicShell";
import { STUDIO_PHOTOGRAPHY } from "@/lib/data/studio-media";
import { getSiteSettings } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Mairaa Technologies—an international digital transformation studio uniting AI automation, software engineering, creative branding, and performance marketing.",
};

const PRINCIPLES = [
  {
    icon: Cpu,
    title: "Engineering-First Discipline",
    text: "Every website, application, and AI workflow is built with clean TypeScript, strict validation, and cloud-ready scalability.",
  },
  {
    icon: Layers,
    title: "Unified Studio Execution",
    text: "Software engineers, AI specialists, brand designers, and growth strategists collaborate under one cohesive roof.",
  },
  {
    icon: Shield,
    title: "Security & Transparency",
    text: "We treat client data, authentication, and operational telemetry with enterprise care—no shortcuts or opaque lock-in.",
  },
  {
    icon: Compass,
    title: "Commercial Clarity",
    text: "Success is measured by calmer workflows, stronger brand trust, and durable commercial growth.",
  },
];

const TARGET_CUSTOMERS = [
  "Startups launching investor-ready MVPs",
  "Small and medium businesses automating operations",
  "E-commerce & D2C brands scaling conversions",
  "Corporate organizations modernizing legacy platforms",
  "Healthcare clinics & diagnostic networks",
  "Educational institutions & EdTech platforms",
  "Retailers & multi-branch commercial outlets",
  "Real estate developers & property advisories",
  "Entrepreneurs building category-defining products",
];

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <PublicShell>
      {/* Editorial Hero Banner */}
      <section className="relative overflow-hidden bg-[#FAF9F6] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
                About Mairaa Technologies
              </span>
              <h1 className="font-display text-4xl font-semibold tracking-[-0.025em] text-[#252525] sm:text-5xl leading-[1.1]">
                Where Engineering Rigor Meets Quiet Editorial Craft.
              </h1>
              <p className="text-lg leading-relaxed text-[#5D5A55]">
                Mairaa Technologies is a Digital Studio &amp; Engineering Company
                helping businesses grow through Website Development, E-Commerce
                Development, Branding &amp; Creative Design, Digital Marketing,
                Social Media Management, Online Promotions, SEO &amp; Google Ads,
                and AI &amp; Business Automation.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact?intent=start-project"
                  className="inline-flex items-center gap-2 rounded-full bg-[#252525] px-7 py-3.5 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#141414]"
                >
                  Work With Our Studio
                  <ArrowRight className="h-4 w-4 text-[#B69A70]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="editorial-image-zoom relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-[#252525]/10 bg-[#F1EEE8] shadow-[0_24px_60px_-30px_rgba(37,37,37,0.22)]">
                <Image
                  src={STUDIO_PHOTOGRAPHY.companyIntro.src}
                  alt={STUDIO_PHOTOGRAPHY.companyIntro.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-t border-[#252525]/8 bg-[#F1EEE8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="editorial-surface rounded-3xl p-8 sm:p-10 space-y-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#8F744C]">
              Our Mission
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#252525] sm:text-3xl">
              Make Enterprise-Grade AI &amp; Software Accessible.
            </h2>
            <p className="text-sm leading-relaxed text-[#5D5A55]">
              We empower organizations of every scale—from ambitious founders to
              established commercial enterprises—to replace manual friction with
              intelligent systems, memorable branding, and high-converting
              digital products.
            </p>
          </div>

          <div className="rounded-3xl border border-[#252525]/8 bg-[#DCE8F2]/55 p-8 sm:p-10 space-y-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#2C4356]">
              Our Vision
            </span>
            <h2 className="font-display text-2xl font-semibold text-[#252525] sm:text-3xl">
              Technology That Feels Human, Calm, and Trustworthy.
            </h2>
            <p className="text-sm leading-relaxed text-[#3F3D3A]">
              Our ethos—&ldquo;{settings.tagline}&rdquo;—shapes every engagement.
              We build resilient foundations, automate repetitive operations,
              and elevate your market presence for lasting growth.
            </p>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="bg-[#FAF9F6] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
              Studio Principles
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#252525] sm:text-4xl">
              Built Around Reliability, Craft, and Speed.
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PRINCIPLES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="editorial-surface rounded-3xl p-7"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F1EEE8] text-[#8F744C]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-[#252525]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5D5A55]">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Who We Partner With */}
      <section className="border-t border-[#252525]/8 bg-[#F1EEE8] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5 space-y-5">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
              Who We Partner With
            </span>
            <h2 className="font-display text-3xl font-semibold text-[#252525]">
              Solutions Tailored to Modern Organizations.
            </h2>
            <p className="text-sm leading-relaxed text-[#5D5A55]">
              Whether you need a custom GST billing platform for retail branches
              or a full-stack AI automation &amp; marketing engine for a venture
              launch, our architecture scales with your goals.
            </p>
            <div className="pt-2">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#252525]/15 bg-white px-6 py-3 text-sm font-semibold text-[#252525] transition-colors hover:border-[#B69A70]"
              >
                Explore Our 6 Services
                <ArrowRight className="h-4 w-4 text-[#8F744C]" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {TARGET_CUSTOMERS.map((customer) => (
              <div
                key={customer}
                className="flex items-center gap-3 rounded-2xl border border-[#252525]/8 bg-white px-4 py-3.5 text-sm text-[#252525]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#8F744C]" />
                <span>{customer}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProcessSection />
      <CTASection
        whatsappNumber={settings.whatsapp_number}
        companyName={settings.company_name}
      />
    </PublicShell>
  );
}
