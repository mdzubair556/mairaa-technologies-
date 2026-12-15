"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ImageReveal, Reveal } from "@/components/animations/Reveal";
import { STUDIO_PHOTOGRAPHY } from "@/lib/data/studio-media";

const PILLARS = [
  {
    index: "01",
    title: "Intelligent Automation",
    description:
      "Custom AI assistants, CRM qualification, and workflow pipelines engineered to remove repetitive friction.",
  },
  {
    index: "02",
    title: "Thoughtful Software",
    description:
      "Modular web platforms, Android apps, e-commerce flagships, and GST billing systems built to last.",
  },
  {
    index: "03",
    title: "Creative Brand Direction",
    description:
      "Cohesive visual identities, tactile design systems, and promotional motion tailored for authority.",
  },
  {
    index: "04",
    title: "Measured Commercial Growth",
    description:
      "Search visibility and paid acquisition campaigns anchored to transparent pipeline metrics.",
  },
];

export function IntroSection() {
  return (
    <section className="relative border-t border-[#252525]/8 bg-[#F1EEE8] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left: Framed Creative Studio Photography */}
          <ImageReveal className="lg:col-span-6">
            <div className="rounded-[28px] border border-[#252525]/8 bg-white p-3 sm:p-4 shadow-[0_24px_60px_-32px_rgba(37,37,37,0.2)]">
              <div className="editorial-image-zoom relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#252525]/8 bg-[#F1EEE8]">
                <Image
                  src={STUDIO_PHOTOGRAPHY.companyIntro.src}
                  alt={STUDIO_PHOTOGRAPHY.companyIntro.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-4 px-2 py-1 text-xs text-[#77746F]">
                <span>Multidisciplinary engineering, design &amp; growth specialists</span>
                <span className="shrink-0 font-semibold text-[#8F744C]">
                  Mairaa Studio
                </span>
              </div>
            </div>
          </ImageReveal>

          {/* Right: Editorial Company Narrative & Hairline Pillars */}
          <Reveal className="lg:col-span-6 space-y-7">
            <div className="space-y-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
                Who We Are
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-[#252525] sm:text-4xl leading-[1.15]">
                One Studio Uniting Engineering Discipline With Editorial Taste.
              </h2>
              <p className="text-base leading-relaxed text-[#5D5A55]">
                Mairaa Technologies partners with ambitious founders, growing
                SMEs, and established enterprises to modernize operations and
                elevate how customers experience their brand.
              </p>
            </div>

            <div className="divide-y divide-[#252525]/10 border-y border-[#252525]/10">
              {PILLARS.map((item) => (
                <div
                  key={item.index}
                  className="grid grid-cols-12 gap-x-3 gap-y-1 py-4 sm:items-baseline"
                >
                  <span className="col-span-2 sm:col-span-1 text-xs font-semibold text-[#8F744C]">
                    {item.index}
                  </span>
                  <h3 className="col-span-10 sm:col-span-4 font-display text-sm sm:text-base font-semibold text-[#252525]">
                    {item.title}
                  </h3>
                  <p className="col-span-10 col-start-3 sm:col-span-7 sm:col-start-auto text-sm leading-relaxed text-[#5D5A55]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

            <div>
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-[#252525] transition-colors hover:text-[#8F744C]"
              >
                Read Our Studio Story
                <ArrowRight className="h-4 w-4 text-[#B69A70] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
