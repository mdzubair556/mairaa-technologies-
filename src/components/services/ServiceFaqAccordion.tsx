"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import type { ServiceFAQ } from "@/types";

export function ServiceFaqAccordion({ faqs }: { faqs: ServiceFAQ[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={faq.question}
            className="overflow-hidden rounded-2xl border border-[#252525]/10 bg-white"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left font-display text-base font-semibold text-[#252525] transition-colors hover:bg-[#FAF9F6]"
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 text-[#8F744C] transition-transform duration-200",
                  isOpen && "rotate-180"
                )}
              />
            </button>
            {isOpen && (
              <div className="border-t border-[#252525]/8 bg-[#FAF9F6]/60 px-6 py-4 text-sm leading-relaxed text-[#5D5A55]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
