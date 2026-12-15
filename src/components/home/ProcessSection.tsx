"use client";

import Image from "next/image";
import { ImageReveal, Reveal } from "@/components/animations/Reveal";
import { STUDIO_PHOTOGRAPHY } from "@/lib/data/studio-media";

const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description:
      "Stakeholder workshops, workflow audits, and honest alignment around commercial objectives.",
  },
  {
    step: "02",
    title: "Strategize",
    description:
      "Clear technical architecture, automation mapping, and milestone planning with zero ambiguity.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "Editorial visual direction, calm typography, and interactive prototypes validated before build.",
  },
  {
    step: "04",
    title: "Develop",
    description:
      "Modular TypeScript, mobile, and API engineering paired with structured QA and security checks.",
  },
  {
    step: "05",
    title: "Launch",
    description:
      "Controlled cloud deployment, SEO verification, team training, and real-time telemetry.",
  },
  {
    step: "06",
    title: "Grow",
    description:
      "Continuous performance optimization, conversion experiments, and long-term technical stewardship.",
  },
];

export function ProcessSection() {
  return (
    <section className="relative bg-[#FAF9F6] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          <Reveal className="lg:col-span-6 space-y-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
              Our Working Process
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-[#252525] sm:text-4xl leading-[1.15]">
              A Calm, Methodical Path From First Conversation to Launch.
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-[#5D5A55]">
              Great digital products feel effortless because the process behind
              them is disciplined. Every engagement moves through six clear,
              collaborative stages.
            </p>
          </Reveal>

          <ImageReveal className="lg:col-span-6">
            <div className="rounded-[28px] border border-[#252525]/8 bg-[#F1EEE8]/80 p-3 sm:p-4">
              <div className="editorial-image-zoom relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#252525]/8 bg-white">
                <Image
                  src={STUDIO_PHOTOGRAPHY.processRoom.src}
                  alt={STUDIO_PHOTOGRAPHY.processRoom.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </ImageReveal>
        </div>

        {/* Six-Stage Horizontal Architecture */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[#252525]/10 pt-12 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((item, idx) => (
            <Reveal
              key={item.step}
              delay={idx * 0.05}
              className="group flex h-full flex-col justify-between rounded-2xl border border-[#252525]/8 bg-white p-7 transition-all duration-300 hover:border-[#B69A70]/60 hover:shadow-[0_18px_40px_-28px_rgba(37,37,37,0.22)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-[#8F744C]">
                    Stage {item.step}
                  </span>
                  <span className="h-1.5 w-8 rounded-full bg-[#F1EEE8] transition-colors group-hover:bg-[#B69A70]" />
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-[#252525]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#5D5A55]">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
