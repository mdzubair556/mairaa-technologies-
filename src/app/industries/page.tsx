import type { Metadata } from "next";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { CTASection } from "@/components/home/CTASection";
import { PublicShell } from "@/components/layout/PublicShell";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { INDUSTRIES_DATA } from "@/lib/data/default-content";
import { getSiteSettings } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Discover how Mairaa Technologies delivers tailored AI automation, software, and digital growth across Healthcare, Education, Retail, E-Commerce, Real Estate, Finance, Manufacturing, and Startups.",
};

export default async function IndustriesPage() {
  const settings = await getSiteSettings();

  return (
    <PublicShell>
      <section className="relative overflow-hidden bg-[#FAF9F6] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
              Industries We Serve
            </span>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.025em] text-[#252525] sm:text-5xl leading-[1.1]">
              Domain-Aware Digital Systems for Modern Sectors.
            </h1>
            <p className="text-lg leading-relaxed text-[#5D5A55]">
              Every industry carries unique workflows, compliance expectations,
              and customer journeys. We tailor software, AI automation, and
              brand strategy across eight primary verticals.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2">
            {INDUSTRIES_DATA.map((industry) => (
              <section
                id={industry.slug}
                key={industry.id}
                className="scroll-mt-28 editorial-surface flex flex-col justify-between rounded-3xl p-8"
              >
                <div>
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCE8F2] text-[#2C4356]">
                      <DynamicIcon name={industry.icon_name} className="h-6 w-6" />
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-[#252525]">
                      {industry.name}
                    </h2>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#5D5A55]">
                    {industry.summary}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#252525]/8 pt-5 sm:grid-cols-2">
                    <div className="rounded-2xl bg-[#FAF9F6] p-4">
                      <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#77746F]">
                        Key Friction Points
                      </h3>
                      <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#5D5A55]">
                        {industry.challenges.map((ch) => (
                          <li key={ch}>• {ch}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl bg-[#F1EEE8]/80 p-4">
                      <h3 className="text-[11px] font-semibold uppercase tracking-wider text-[#8F744C]">
                        Mairaa Solutions
                      </h3>
                      <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-[#252525]">
                        {industry.solutions.map((sol) => (
                          <li key={sol} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8F744C]" />
                            <span>{sol}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#252525]/8 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {industry.recommended_services.map((svc) => (
                      <span
                        key={svc}
                        className="rounded-full bg-[#F1EEE8] px-3 py-1 text-[11px] font-medium text-[#3F3D3A]"
                      >
                        {svc}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/contact?service=${encodeURIComponent(industry.recommended_services[0])}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#252525] transition-colors hover:text-[#8F744C]"
                  >
                    Discuss {industry.name}
                    <ArrowRight className="h-4 w-4 text-[#B69A70]" />
                  </Link>
                </div>
              </section>
            ))}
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
