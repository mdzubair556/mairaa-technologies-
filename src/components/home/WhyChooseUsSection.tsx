"use client";

import Image from "next/image";
import { Reveal } from "@/components/animations/Reveal";
import { STUDIO_PHOTOGRAPHY } from "@/lib/data/studio-media";

const PILLARS = [
  {
    number: "01",
    title: "Human-Centered Creative Direction",
    description:
      "Every brand, interface, and digital product is crafted to feel warm, clear, and trustworthy—never cold or templated.",
  },
  {
    number: "02",
    title: "Senior Engineering Discipline",
    description:
      "Clean Next.js, TypeScript, Android, and PostgreSQL architectures designed for long-term maintainability and security.",
  },
  {
    number: "03",
    title: "Pragmatic AI Automation",
    description:
      "We deploy AI where it genuinely helps teams—customer triage, lead qualification, CRM syncing, and workflow reporting.",
  },
  {
    number: "04",
    title: "Unified Strategy & Execution",
    description:
      "Website development, e-commerce, branding, and digital marketing collaborate inside one studio so your message stays cohesive.",
  },
  {
    number: "05",
    title: "Real Client Accountability",
    description:
      "Clear milestones, honest communication, and deliverables anchored to real business goals rather than hollow promises.",
  },
  {
    number: "06",
    title: "Dependable Post-Launch Care",
    description:
      "Structured maintenance, ongoing promotion support, and responsive human assistance long after launch day.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="relative border-t border-[#252525]/8 bg-[#F1EEE8] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
          {/* Left Sticky Editorial Column */}
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-7">
            <div className="space-y-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
                Why Choose Mairaa Technologies
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-[#252525] sm:text-4xl leading-[1.15]">
                Built on Trust, Precision, and Enduring Quality.
              </h2>
              <p className="text-base leading-relaxed text-[#5D5A55]">
                Businesses partner with Mairaa Technologies when they want a
                dependable digital studio and engineering company that cares
                about real craft and lasting execution.
              </p>
            </div>

            <div className="rounded-[24px] border border-[#252525]/8 bg-white p-3 shadow-[0_20px_50px_-30px_rgba(37,37,37,0.2)]">
              <div className="editorial-image-zoom relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#FAF9F6]">
                <Image
                  src={STUDIO_PHOTOGRAPHY.aboutCraft.src}
                  alt={STUDIO_PHOTOGRAPHY.aboutCraft.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="mt-3 grid grid-cols-3 divide-x divide-[#252525]/10 rounded-xl bg-[#FAF9F6] py-3.5 text-center px-2">
                <div>
                  <p className="text-xs font-semibold text-[#252525]">Web &amp; Shop</p>
                  <p className="mt-0.5 text-[11px] text-[#77746F]">Development</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#252525]">Brand &amp; Ads</p>
                  <p className="mt-0.5 text-[11px] text-[#77746F]">Promotions</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#8F744C]">AI &amp; Tools</p>
                  <p className="mt-0.5 text-[11px] text-[#77746F]">Automation</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right Numbered Architectural List aligned cleanly at top */}
          <div className="lg:col-span-7 divide-y divide-[#252525]/12 border-b border-[#252525]/12">
            {PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.number}
                delay={idx * 0.04}
                className={`group grid grid-cols-1 gap-2 sm:grid-cols-12 sm:items-baseline ${
                  idx === 0 ? "pt-0 pb-7" : "py-7"
                }`}
              >
                <span className="sm:col-span-2 font-display text-sm font-semibold tracking-wider text-[#B69A70] transition-colors group-hover:text-[#252525]">
                  {pillar.number}
                </span>
                <div className="sm:col-span-10 space-y-2">
                  <h3 className="font-display text-xl font-semibold text-[#252525]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5D5A55]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
