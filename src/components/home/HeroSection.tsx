"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { STUDIO_PHOTOGRAPHY } from "@/lib/data/studio-media";

const DISCIPLINES = [
  "Website & E-Commerce Development",
  "Branding, Promotions & Digital Marketing",
  "SEO, Google Ads & AI Automation",
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  const handleExploreWork = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById("our-work");
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF9F6] pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-[#F1EEE8]/65 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={false}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#252525]/12 bg-white px-3.5 py-1.5 text-[11px] sm:text-xs font-medium tracking-wide text-[#5D5A55] shadow-[0_6px_18px_-12px_rgba(37,37,37,0.2)]">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B69A70]" />
              <span className="leading-snug">
                MAIRAA TECHNOLOGIES • DIGITAL STUDIO &amp; ENGINEERING COMPANY
              </span>
            </div>

            <h1 className="font-display text-4xl font-semibold tracking-[-0.025em] text-[#252525] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Building Digital Experiences. Empowering Business Growth.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#5D5A55] sm:text-lg">
              We help businesses grow through professional website development,
              creative branding, digital marketing and innovative technology
              solutions. From building digital platforms to promoting brands,
              Mairaa Technologies brings ideas to life.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center pt-1">
              <Link
                href="/#our-work"
                onClick={handleExploreWork}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#252525] px-7 py-3.5 text-sm font-semibold text-[#FAF9F6] shadow-[0_14px_30px_-14px_rgba(37,37,37,0.5)] transition-all duration-300 hover:bg-[#141414]"
              >
                Explore Our Work
                <ArrowRight className="h-4 w-4 text-[#B69A70] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/contact?intent=start-project"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#252525]/18 bg-white px-7 py-3.5 text-sm font-semibold text-[#252525] transition-all duration-300 hover:border-[#B69A70] hover:bg-[#F1EEE8]/60"
              >
                Start Your Project
                <ArrowUpRight className="h-4 w-4 text-[#77746F]" />
              </Link>
            </div>

            {/* Clean Capability Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#252525]/10 pt-7">
              {DISCIPLINES.map((item) => (
                <div
                  key={item}
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#5D5A55]"
                >
                  <Check className="h-3.5 w-3.5 shrink-0 text-[#8F744C]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Art-Directed Photography Composition */}
          <motion.div
            initial={false}
            animate={prefersReduced ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-6"
          >
            <div className="rounded-[28px] border border-[#252525]/8 bg-[#DCE8F2]/55 p-3 sm:p-4 shadow-[0_28px_64px_-34px_rgba(37,37,37,0.22)]">
              {/* Primary Studio Collaboration Photograph */}
              <div className="editorial-image-zoom relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#252525]/10 bg-[#F1EEE8]">
                <Image
                  src={STUDIO_PHOTOGRAPHY.heroPrimary.src}
                  alt={STUDIO_PHOTOGRAPHY.heroPrimary.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Centered Studio Note Card */}
              <div className="mt-3 sm:mt-4 rounded-2xl border border-[#252525]/8 bg-white px-5 py-4 text-center shadow-[0_12px_30px_-20px_rgba(37,37,37,0.18)]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8F744C]">
                  Digital Studio &amp; Engineering Company
                </p>
                <p className="mt-1 text-sm font-semibold text-[#252525]">
                  Websites, Branding, Digital Marketing &amp; Automation Under One Roof
                </p>
                <p className="mt-1 text-xs text-[#77746F]">
                  Built around real client deliverables, clarity, and measurable execution.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
