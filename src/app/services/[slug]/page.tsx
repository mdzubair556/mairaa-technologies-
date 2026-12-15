import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTASection } from "@/components/home/CTASection";
import { PublicShell } from "@/components/layout/PublicShell";
import { ServiceFaqAccordion } from "@/components/services/ServiceFaqAccordion";
import { ServiceVisualShowcase } from "@/components/services/ServiceVisualShowcase";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import {
  getPublishedServices,
  getServiceBySlug,
  getSiteSettings,
} from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.short_description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, allServices, settings] = await Promise.all([
    getServiceBySlug(slug),
    getPublishedServices(),
    getSiteSettings(),
  ]);

  if (!service) {
    notFound();
  }

  const otherServices = allServices
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  return (
    <PublicShell>
      {/* Service Hero */}
      <section className="relative overflow-hidden bg-[#FAF9F6] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#5D5A55] transition-colors hover:text-[#252525]"
          >
            <ArrowLeft className="h-4 w-4 text-[#8F744C]" />
            Back to All Services
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#252525]/10 bg-white text-[#8F744C]">
                  <DynamicIcon name={service.icon_name} className="h-5 w-5" />
                </div>
                <span className="rounded-full bg-[#F1EEE8] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#8F744C]">
                  {service.category}
                </span>
              </div>

              <h1 className="font-display text-4xl font-semibold tracking-[-0.025em] text-[#252525] sm:text-5xl leading-[1.1]">
                {service.title}
              </h1>

              <p className="text-lg leading-relaxed text-[#3F3D3A]">
                {service.short_description}
              </p>

              {service.full_description && (
                <p className="text-base leading-relaxed text-[#5D5A55]">
                  {service.full_description}
                </p>
              )}

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link
                  href={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#252525] px-7 py-3.5 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#141414]"
                >
                  Enquire About {service.title}
                  <ArrowRight className="h-4 w-4 text-[#B69A70]" />
                </Link>
                <Link
                  href="/portfolio"
                  className="inline-flex items-center gap-2 rounded-full border border-[#252525]/15 bg-white px-7 py-3.5 text-sm font-semibold text-[#252525] transition-colors hover:border-[#B69A70]"
                >
                  See Related Builds
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ServiceVisualShowcase slug={service.slug} />
            </div>
          </div>
        </div>
      </section>

      {/* Key Deliverables & Ideal Sectors Band */}
      <section className="border-t border-[#252525]/8 bg-[#F1EEE8] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4 editorial-surface rounded-3xl p-7 space-y-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#8F744C]">
              <Layers className="h-4 w-4" />
              <span>Key Deliverables</span>
            </div>
            <ul className="space-y-3.5">
              {(service.deliverables && service.deliverables.length > 0
                ? service.deliverables
                : service.features.slice(0, 4)
              ).map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#252525]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A70]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {service.ideal_for && service.ideal_for.length > 0 && (
              <div className="border-t border-[#252525]/8 pt-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#77746F]">
                  Ideal For
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {service.ideal_for.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-[#DCE8F2]/75 px-3 py-1 text-xs font-medium text-[#2C4356]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-4 editorial-surface rounded-3xl p-7">
            <h2 className="font-display text-2xl font-semibold text-[#252525]">
              Core Capabilities
            </h2>
            <p className="mt-2 text-sm text-[#5D5A55]">
              Scoped around what your team needs today, with room to expand.
            </p>
            <div className="mt-6 space-y-2.5">
              {service.features.map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 rounded-xl border border-[#252525]/8 bg-[#FAF9F6] px-4 py-3 text-sm font-medium text-[#252525]"
                >
                  <Sparkles className="h-4 w-4 shrink-0 text-[#B69A70]" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 editorial-surface rounded-3xl p-7">
            <h2 className="font-display text-2xl font-semibold text-[#252525]">
              Business Benefits
            </h2>
            <p className="mt-2 text-sm text-[#5D5A55]">
              Engineered to elevate operational speed, reliability, and customer
              trust.
            </p>
            <ul className="mt-6 space-y-4">
              {service.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#3F3D3A]"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8F744C]" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="bg-[#FAF9F6] py-16 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 space-y-2 text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
                Frequently Asked Questions
              </span>
              <h2 className="font-display text-3xl font-semibold text-[#252525]">
                Common Questions About {service.title}
              </h2>
            </div>
            <ServiceFaqAccordion faqs={service.faqs} />
          </div>
        </section>
      )}

      {/* Complementary Services */}
      <section className="border-t border-[#252525]/8 bg-[#F1EEE8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-[#252525]">
            Explore Complementary Services
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="editorial-surface editorial-surface-hover block rounded-3xl p-7"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1EEE8] text-[#8F744C]">
                  <DynamicIcon name={other.icon_name} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#252525]">
                  {other.title}
                </h3>
                <p className="mt-2 text-sm text-[#5D5A55] line-clamp-2">
                  {other.short_description}
                </p>
              </Link>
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
