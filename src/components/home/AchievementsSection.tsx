"use client";

import { ArrowUpRight, Globe, Layers, Megaphone, Zap } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";

const ACTUAL_ACHIEVEMENTS = [
  {
    count: "4",
    label: "Website Development Projects",
    detail: "ZaaLuxe, RaithuMithra Borewells, Rudraksha Collections, and Kelson Classico (Men's Wear)",
    status: "Completed",
    icon: Globe,
    tint: "bg-[#DCE8F2]/70 text-[#2C4356]",
  },
  {
    count: "2",
    label: "Branding Clients",
    detail: "Blue Spring (Natural Water Purifier) & Vardhan Technologies — branding & promotional creatives",
    status: "Completed",
    icon: Layers,
    tint: "bg-[#F1EEE8] text-[#8F744C]",
  },
  {
    count: "1",
    label: "Real Estate Digital Marketing Project",
    detail: "SPLENDID70 Apartments online promotional campaign & creative content",
    status: "Completed",
    icon: Megaphone,
    tint: "bg-[#DCE8F2]/70 text-[#2C4356]",
  },
  {
    count: "1",
    label: "Ongoing EV Promotion Project",
    detail: "Kinetic EV active digital promotion and online brand visibility work",
    status: "Ongoing",
    icon: Zap,
    tint: "bg-[#B69A70]/20 text-[#8F744C]",
  },
];

export function AchievementsSection() {
  return (
    <section className="relative border-t border-[#252525]/8 bg-[#F1EEE8] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="grid grid-cols-1 gap-8 border-b border-[#252525]/10 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6 space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
              Company Achievements
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-[#252525] sm:text-4xl">
              OUR WORK SPEAKS FOR ITSELF
            </h2>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <p className="text-base leading-relaxed text-[#5D5A55]">
              At Mairaa Technologies, we turn business ideas into meaningful
              digital experiences. From website development and e-commerce
              platforms to branding, creative promotions and digital marketing, we
              help businesses establish and strengthen their online presence.
            </p>
            <div>
              <Link
                href="/#our-work"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#252525] underline decoration-[#B69A70]/70 underline-offset-4 transition-colors hover:text-[#8F744C]"
              >
                Review Completed &amp; Ongoing Projects Below
                <ArrowUpRight className="h-4 w-4 text-[#8F744C]" />
              </Link>
            </div>
          </div>
        </Reveal>

        {/* Actual Work Category Breakdown */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ACTUAL_ACHIEVEMENTS.map((item, idx) => {
            const Icon = item.icon;
            const isOngoing = item.status === "Ongoing";
            return (
              <Reveal
                key={item.label}
                delay={idx * 0.05}
                className="flex h-full flex-col justify-between rounded-3xl border border-[#252525]/10 bg-white p-7 shadow-[0_16px_40px_-28px_rgba(37,37,37,0.18)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl ${item.tint}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
                        isOngoing
                          ? "bg-[#B69A70] text-white"
                          : "bg-[#F1EEE8] text-[#5D5A55]"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div className="mt-6 font-display text-4xl font-bold tracking-tight text-[#252525]">
                    {item.count}
                  </div>
                  <h3 className="mt-2 min-h-[3.5rem] font-display text-lg font-semibold leading-snug text-[#252525]">
                    {item.label}
                  </h3>
                </div>

                <p className="mt-4 min-h-[4.25rem] border-t border-[#252525]/8 pt-4 text-xs leading-relaxed text-[#5D5A55]">
                  {item.detail}
                </p>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
