"use client";

import { MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/utils";

export function FloatingWhatsApp({
  whatsappNumber,
  companyName = "Mairaa Technologies",
}: {
  whatsappNumber: string;
  companyName?: string;
}) {
  const href = buildWhatsAppUrl(
    whatsappNumber,
    `Hello ${companyName}, I am interested in discussing a project (AI Automation / Software / Digital Marketing / E-Commerce). Please share the next steps.`
  );

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mairaa Technologies on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2.5 rounded-full border border-[#252525]/12 bg-white/95 px-4 py-3 text-sm font-medium text-[#252525] shadow-[0_14px_34px_-12px_rgba(37,37,37,0.28)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B69A70] hover:bg-[#252525] hover:text-white"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-600" />
      </span>
      <MessageCircle className="h-4 w-4 text-emerald-700 transition-colors group-hover:text-emerald-400" />
      <span className="hidden sm:inline">WhatsApp Us</span>
    </a>
  );
}
