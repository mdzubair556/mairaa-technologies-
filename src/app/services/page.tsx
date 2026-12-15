import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { CTASection } from "@/components/home/CTASection";
import { PublicShell } from "@/components/layout/PublicShell";
import { ServiceVisualShowcase } from "@/components/services/ServiceVisualShowcase";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { getPublishedServices, getSiteSettings } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Mairaa Technologies services: AI & Business Automation, Digital Marketing, Branding & Creative Design, E-Commerce Solutions, Web & Mobile App Development, and Billing & Business Software.",
};

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([
    getPublishedServices(),
    getSiteSettings(),
  ]);

  return (
    <PublicShell>
      {/* Editorial Services Header */}
      <section className="relative overflow-hidden bg-[#FAF9F6] pt-16 pb-12 sm:pt-24 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
              Our Practice Areas
            </span>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.025em] text-[#252525] sm:text-5xl leading-[1.1]">
              Six Specialized Pillars of Digital Transformation.
            </h1>
            <p className="text-lg leading-relaxed text-[#5D5A55]">
              Engage us for a focused capability or combine software engineering,
              AI automation, branding, and performance marketing into one
              cohesive growth partnership.
            </p>
          </div>

          {/* Quick Jump Anchor Bar */}
          <div className="mt-10 flex flex-wrap gap-2.5 border-t border-[#252525]/10 pt-7">
            {services.map((service, idx) => (
              <a
                key={service.slug}
                href={`#${service.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-[#252525]/12 bg-white px-4 py-2 text-xs font-medium text-[#252525] transition-colors hover:border-[#B69A70] hover:bg-[#F1EEE8]"
              >
                <span className="text-[#8F744C]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{service.title}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Distinct Editorial Layouts for Each Service */}
      <div className="divide-y divide-[#252525]/8">
        {services.map((service, idx) => {
          const isEven = idx % 2 === 1;
          const indexLabel = String(idx + 1).padStart(2, "0");

          return (
            <section
              id={service.slug}
              key={service.slug}
              className={`scroll-mt-24 py-16 sm:py-24 ${
                isEven ? "bg-[#F1EEE8]" : "bg-[#FAF9F6]"
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
                  <div
                    className={
                      isEven
                        ? "lg:col-span-6 lg:order-2"
                        : "lg:col-span-6 lg:order-1"
                    }
                  >
                    <ServiceVisualShowcase slug={service.slug} />
                  </div>

                  <div
                    className={
                      isEven
                        ? "lg:col-span-6 lg:order-1 space-y-6"
                        : "lg:col-span-6 lg:order-2 space-y-6"
                    }
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#252525]/10 bg-white text-[#8F744C]">
                        <DynamicIcon name={service.icon_name} className="h-5 w-5" />
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F744C]">
                        {indexLabel} • {service.category}
                      </span>
                    </div>

                    <h2 className="font-display text-3xl font-semibold tracking-tight text-[#252525] sm:text-4xl">
                      {service.title}
                    </h2>

                    <p className="text-base leading-relaxed text-[#5D5A55]">
                      {service.full_description || service.short_description}
                    </p>

                    <div className="border-t border-[#252525]/10 pt-5">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#77746F]">
                        Included Capabilities
                      </p>
                      <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {service.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-center gap-2.5 text-sm text-[#252525]"
                          >
                            <Check className="h-4 w-4 shrink-0 text-[#B69A70]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#252525] px-6 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#141414]"
                      >
                        Explore Service Details
                        <ArrowRight className="h-4 w-4 text-[#B69A70]" />
                      </Link>
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-2 rounded-full border border-[#252525]/15 bg-white px-6 py-3 text-sm font-semibold text-[#252525] transition-colors hover:border-[#B69A70]"
                      >
                        Request Quote
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <CTASection
        whatsappNumber={settings.whatsapp_number}
        companyName={settings.company_name}
      />
    </PublicShell>
  );
}
