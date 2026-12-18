"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { buildWhatsAppUrl } from "@/lib/utils";

export function CTASection({
  whatsappNumber = "917569375099",
  companyName = "MAIRAA TECHNOLOGIES",
}: {
  whatsappNumber?: string;
  companyName?: string;
}) {
  const whatsappUrl = buildWhatsAppUrl(
    whatsappNumber,
    `Hello ${companyName}, I have a project idea and would like to speak with your solutions team.`
  );

  return (
    <section className="relative bg-[#FAF9F6] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal className="relative overflow-hidden rounded-3xl border border-[#252525]/10 bg-white px-6 py-14 text-center shadow-[0_28px_70px_-38px_rgba(37,37,37,0.22)] sm:px-14 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#DCE8F2]/75"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#F1EEE8]"
          />

          <div className="relative mx-auto max-w-3xl space-y-6">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.24em] text-[#8F744C]">
              Start a Conversation
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-[#252525] sm:text-4xl lg:text-5xl">
              Have an Idea? Let&apos;s Build Something Enduring.
            </h2>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-[#5D5A55]">
              Share your goals with our strategists and senior engineers. We
              respond with clear technical scope, realistic timelines, and
              thoughtful direction.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 pt-2 sm:flex-row">
              <Link
                href="/contact?intent=start-project"
                className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#252525] px-8 py-4 text-sm font-semibold text-[#FAF9F6] shadow-[0_14px_30px_-14px_rgba(37,37,37,0.45)] transition-all hover:bg-[#141414]"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4 text-[#B69A70] transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#252525]/15 bg-[#FAF9F6] px-8 py-4 text-sm font-semibold text-[#252525] transition-colors hover:border-[#B69A70] hover:bg-[#F1EEE8]"
              >
                <MessageCircle className="h-4 w-4 text-emerald-700" />
                Quick WhatsApp Chat
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
