"use client";

import { Star } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import type { Testimonial } from "@/types";

export function TestimonialsSection({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  if (!testimonials || testimonials.length === 0) return null;

  return (
    <section className="relative border-t border-[#252525]/8 bg-[#F1EEE8] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
              Client Perspectives
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-[#252525] sm:text-4xl">
              Trusted by Founders &amp; Operations Leaders.
            </h2>
          </div>
          <p className="max-w-sm text-sm text-[#5D5A55]">
            Long-term relationships built on clarity, craftsmanship, and
            dependable execution.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {testimonials.slice(0, 6).map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 0.06}
              className="flex flex-col justify-between rounded-3xl border border-[#252525]/10 bg-white p-8 shadow-[0_18px_46px_-30px_rgba(37,37,37,0.2)]"
            >
              <div>
                <div className="flex items-center gap-1 text-[#B69A70]">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 text-[15px] leading-relaxed text-[#252525]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-7 border-t border-[#252525]/8 pt-5">
                <p className="font-display text-sm font-semibold text-[#252525]">
                  {item.author_name}
                </p>
                {(item.author_role || item.company_name) && (
                  <p className="mt-0.5 text-xs text-[#77746F]">
                    {[item.author_role, item.company_name]
                      .filter(Boolean)
                      .join(" • ")}
                  </p>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
