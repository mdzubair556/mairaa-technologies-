import type { Metadata } from "next";
import { CTASection } from "@/components/home/CTASection";
import { PublicShell } from "@/components/layout/PublicShell";
import { PricingSectionClient } from "@/components/pricing/PricingSectionClient";
import { getSiteSettings } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Transparent starting investment tiers and flexible monthly retainers for software development, AI automation, digital marketing, branding, and billing systems.",
};

export default async function PricingPage() {
  const settings = await getSiteSettings();

  return (
    <PublicShell>
      <section className="relative overflow-hidden bg-[#FAF9F6] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl space-y-4 text-center">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
              Investment &amp; Engagement Models
            </span>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.025em] text-[#252525] sm:text-5xl">
              Transparent Pricing Built for Lasting Value.
            </h1>
            <p className="text-lg text-[#5D5A55]">
              Begin with a clearly scoped project milestone or partner with us
              on a dedicated monthly retainer. Final proposals are tailored after
              discovery.
            </p>
          </div>

          <div className="mt-12">
            <PricingSectionClient />
          </div>

          <div className="mt-14 rounded-3xl border border-[#252525]/10 bg-[#F1EEE8] p-7 sm:p-9 text-center">
            <h2 className="font-display text-xl font-semibold text-[#252525]">
              Need a Custom Regional Quote (INR / USD / AED / EUR)?
            </h2>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-[#5D5A55]">
              We support international clients and Indian SMEs with localized
              milestones, GST-compliant invoicing where applicable, and flexible
              phased rollouts.
            </p>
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
