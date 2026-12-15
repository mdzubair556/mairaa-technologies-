"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { PRICING_TIERS } from "@/lib/data/default-content";
import { cn } from "@/lib/utils";

export function PricingSectionClient() {
  const [billingMode, setBillingMode] = useState<"project" | "monthly">("project");

  return (
    <div>
      {/* Billing Toggle */}
      <div className="flex justify-center">
        <div className="inline-flex rounded-full border border-[#252525]/12 bg-[#F1EEE8] p-1">
          <button
            type="button"
            onClick={() => setBillingMode("project")}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-medium transition-all",
              billingMode === "project"
                ? "bg-[#252525] text-[#FAF9F6]"
                : "text-[#5D5A55] hover:text-[#252525]"
            )}
          >
            Fixed-Scope Project
          </button>
          <button
            type="button"
            onClick={() => setBillingMode("monthly")}
            className={cn(
              "rounded-full px-5 py-2 text-sm font-medium transition-all",
              billingMode === "monthly"
                ? "bg-[#252525] text-[#FAF9F6]"
                : "text-[#5D5A55] hover:text-[#252525]"
            )}
          >
            Monthly Growth Retainer
          </button>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3">
        {PRICING_TIERS.map((tier) => {
          const price =
            billingMode === "project" ? tier.projectPrice : tier.monthlyPrice;
          const periodLabel =
            price === "Custom"
              ? "Tailored enterprise scope"
              : billingMode === "project"
              ? "Starting project investment"
              : "Per month (flexible retainer)";

          return (
            <div
              key={tier.id}
              className={cn(
                "relative flex flex-col justify-between rounded-3xl p-8 transition-all",
                tier.highlighted
                  ? "border border-[#B69A70] bg-white shadow-[0_24px_60px_-30px_rgba(37,37,37,0.22)]"
                  : "editorial-surface"
              )}
            >
              {tier.highlighted && (
                <span className="absolute -top-3.5 left-8 rounded-full bg-[#252525] px-4 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FAF9F6]">
                  Recommended
                </span>
              )}

              <div>
                <h2 className="font-display text-2xl font-semibold text-[#252525]">
                  {tier.name}
                </h2>
                <p className="mt-2 text-sm text-[#5D5A55]">{tier.subtitle}</p>

                <div className="mt-7 border-y border-[#252525]/10 py-6">
                  <div className="font-display text-4xl font-bold text-[#252525]">
                    {price}
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#8F744C]">
                    {periodLabel}
                  </p>
                </div>

                <ul className="mt-6 space-y-3.5">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-3 text-sm text-[#3F3D3A]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A70]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-4">
                <Link
                  href={`/contact?budget=${encodeURIComponent(
                    price === "Custom" ? "Enterprise ($10,000+)" : `${tier.name} (${price})`
                  )}`}
                  className={cn(
                    "inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-all",
                    tier.highlighted
                      ? "bg-[#252525] text-[#FAF9F6] hover:bg-[#141414]"
                      : "border border-[#252525]/15 bg-[#FAF9F6] text-[#252525] hover:border-[#B69A70] hover:bg-[#F1EEE8]"
                  )}
                >
                  {tier.ctaLabel}
                  <ArrowRight className="h-4 w-4 text-[#B69A70]" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
