import type { Metadata } from "next";
import { CTASection } from "@/components/home/CTASection";
import { PublicShell } from "@/components/layout/PublicShell";
import { PortfolioGallery } from "@/components/portfolio/PortfolioGallery";
import { getPublishedProjects, getSiteSettings } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Our Work & Portfolio",
  description:
    "Explore Mairaa Technologies' completed client websites, e-commerce platforms, branding engagements, real estate digital marketing, and ongoing EV promotion work.",
};

export default async function PortfolioPage({
  searchParams,
}: {
  searchParams: Promise<{ project?: string }>;
}) {
  const [{ project }, projects, settings] = await Promise.all([
    searchParams,
    getPublishedProjects(),
    getSiteSettings(),
  ]);

  return (
    <PublicShell>
      <section className="relative overflow-hidden bg-[#FAF9F6] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
              Our Work &amp; Achievements
            </span>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.025em] text-[#252525] sm:text-5xl leading-[1.1]">
              Completed Client Projects &amp; Ongoing Campaigns.
            </h1>
            <p className="text-lg leading-relaxed text-[#5D5A55]">
              Browse actual client work delivered by Mairaa Technologies across
              e-commerce, business websites, branding, real estate marketing,
              and active electric vehicle promotion.
            </p>
          </div>

          <div className="mt-12">
            <PortfolioGallery projects={projects} initialSlug={project} />
          </div>
        </div>
      </section>

      <CTASection
        whatsappNumber={settings.whatsapp_number}
        companyName={settings.company_name}
      />
    </PublicShell>
  );
}
