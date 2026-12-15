"use client";

import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { DynamicIcon } from "@/components/ui/DynamicIcon";
import { INDUSTRIES_DATA } from "@/lib/data/default-content";
import { cn } from "@/lib/utils";

export function IndustriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const selected = INDUSTRIES_DATA[activeIndex] || INDUSTRIES_DATA[0];

  return (
    <section className="relative border-t border-[#252525]/8 bg-[#F1EEE8] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-5 border-b border-[#252525]/10 pb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
              Industries We Serve
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-[#252525] sm:text-4xl">
              Domain-Aware Craft Across Eight Key Sectors.
            </h2>
            <p className="text-base text-[#5D5A55]">
              Select a vertical to preview how we adapt software, automation,
              and brand growth to real operational demands.
            </p>
          </div>
          <Link
            href="/industries"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#252525]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#252525] transition-colors hover:border-[#B69A70]"
          >
            View All Industry Blueprints
            <ArrowUpRight className="h-4 w-4 text-[#8F744C]" />
          </Link>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Interactive Sector Selector stretched cleanly to match right panel */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3 lg:grid-rows-4">
            {INDUSTRIES_DATA.map((industry, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={industry.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl border px-4 py-4 text-left transition-all duration-200",
                    isSelected
                      ? "border-[#B69A70] bg-white text-[#252525] shadow-[0_14px_30px_-20px_rgba(37,37,37,0.28)]"
                      : "border-[#252525]/8 bg-[#FAF9F6]/75 text-[#5D5A55] hover:border-[#252525]/20 hover:bg-white"
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors",
                      isSelected
                        ? "bg-[#DCE8F2] text-[#2C4356]"
                        : "bg-[#F1EEE8] text-[#77746F]"
                    )}
                  >
                    <DynamicIcon name={industry.icon_name} className="h-4.5 w-4.5" />
                  </span>
                  <span className="font-display text-sm font-semibold">
                    {industry.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Active Sector Architecture Detail */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-[#252525]/10 bg-white p-7 sm:p-9 shadow-[0_24px_60px_-34px_rgba(37,37,37,0.22)]">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#252525]/8 pb-5">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DCE8F2] text-[#2C4356]">
                    <DynamicIcon name={selected.icon_name} className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F744C]">
                      Sector Focus
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#252525]">
                      {selected.name}
                    </h3>
                  </div>
                </div>

                <Link
                  href={`/industries#${selected.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#252525]/12 bg-[#FAF9F6] px-4 py-2 text-xs font-semibold text-[#252525] transition-colors hover:border-[#B69A70]"
                >
                  Full Overview
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8F744C]" />
                </Link>
              </div>

              <p className="mt-5 text-base leading-relaxed text-[#5D5A55]">
                {selected.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#FAF9F6] p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#77746F]">
                    Common Bottlenecks
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#5D5A55]">
                    {selected.challenges.map((ch) => (
                      <li key={ch} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B69A70]" />
                        <span>{ch}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl bg-[#DCE8F2]/45 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#2C4356]">
                    Mairaa Architecture
                  </p>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#252525]">
                    {selected.solutions.map((sol) => (
                      <li key={sol} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8F744C]" />
                        <span>{sol}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#252525]/8 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {selected.recommended_services.map((svc) => (
                  <span
                    key={svc}
                    className="rounded-full bg-[#F1EEE8] px-3 py-1 text-xs font-medium text-[#3F3D3A]"
                  >
                    {svc}
                  </span>
                ))}
              </div>
              <Link
                href={`/contact?service=${encodeURIComponent(selected.recommended_services[0])}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#252525] transition-colors hover:text-[#8F744C]"
              >
                Plan a {selected.name} Project
                <ArrowRight className="h-4 w-4 text-[#B69A70]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
