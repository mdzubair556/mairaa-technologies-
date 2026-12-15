"use client";

import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { ServiceVisualShowcase } from "@/components/services/ServiceVisualShowcase";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import type { ServiceItem } from "@/types";

export function ServicesGridSection({
  services,
}: {
  services: ServiceItem[];
}) {
  return (
    <section className="relative bg-[#FAF9F6] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <Reveal className="flex flex-col gap-5 border-b border-[#252525]/10 pb-12 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
              Our Six Practice Areas
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-[#252525] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.12]">
              Crafted Capabilities Designed Around Real Business Outcomes.
            </h2>
          </div>
          <div className="flex flex-col items-start gap-3 md:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#5D5A55] md:text-right">
              Each discipline blends authentic visual craft, reliable systems
              architecture, and dedicated execution.
            </p>
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 rounded-full border border-[#252525]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#252525] transition-all hover:border-[#B69A70]"
            >
              Explore All Services
              <ArrowUpRight className="h-4 w-4 text-[#8F744C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>
        </Reveal>

        {/* Six Distinct Alternating Editorial Service Showcases */}
        <div className="mt-16 space-y-24 sm:space-y-28">
          {services.slice(0, 6).map((service, idx) => {
            const isReversed = idx % 2 === 1;
            const indexNumber = String(idx + 1).padStart(2, "0");

            return (
              <Reveal
                key={service.slug}
                delay={0.05}
                className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14"
              >
                {/* Visual Composition Column */}
                <div
                  className={
                    isReversed ? "lg:col-span-6 lg:order-2" : "lg:col-span-6 lg:order-1"
                  }
                >
                  <ServiceVisualShowcase slug={service.slug} />
                </div>

                {/* Editorial Details Column */}
                <div
                  className={
                    isReversed
                      ? "lg:col-span-6 lg:order-1 space-y-6"
                      : "lg:col-span-6 lg:order-2 space-y-6"
                  }
                >
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#252525]/10 bg-white text-[#8F744C] shadow-xs">
                      <DynamicIcon name={service.icon_name} className="h-5 w-5" />
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F744C]">
                      {indexNumber} • {service.category}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-semibold tracking-tight text-[#252525] sm:text-3xl">
                    {service.title}
                  </h3>

                  <p className="text-base leading-relaxed text-[#5D5A55]">
                    {service.full_description || service.short_description}
                  </p>

                  {/* Capabilities Grid */}
                  <div className="grid grid-cols-1 gap-2.5 border-t border-[#252525]/10 pt-5 sm:grid-cols-2">
                    {service.features.slice(0, 6).map((feat) => (
                      <div
                        key={feat}
                        className="flex items-center gap-2.5 text-sm text-[#3A3835]"
                      >
                        <Check className="h-4 w-4 shrink-0 text-[#B69A70]" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Service Actions */}
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <Link
                      href={`/services/${service.slug}`}
                      className="group inline-flex items-center gap-2 rounded-full bg-[#252525] px-6 py-3 text-sm font-semibold text-[#FAF9F6] transition-colors hover:bg-[#141414]"
                    >
                      View Service Details
                      <ArrowRight className="h-4 w-4 text-[#B69A70] transition-transform group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                      href={`/contact?service=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#252525] underline decoration-[#B69A70]/60 underline-offset-4 transition-colors hover:text-[#8F744C]"
                    >
                      Enquire for {service.title.split(" ")[0]}
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
