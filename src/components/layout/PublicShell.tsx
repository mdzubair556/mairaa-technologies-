import type { ReactNode } from "react";
import { getPublishedServices, getSiteSettings } from "@/lib/supabase/queries";
import { FloatingWhatsApp } from "./FloatingWhatsApp";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

export async function PublicShell({ children }: { children: ReactNode }) {
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getPublishedServices(),
  ]);

  return (
    <div className="relative flex min-h-screen flex-col bg-[#FAF9F6] text-[#252525]">
      <Navbar />
      <main className="flex-1 pt-[76px]">{children}</main>
      <Footer settings={settings} services={services} />
      <FloatingWhatsApp
        whatsappNumber={settings.whatsapp_number}
        companyName={settings.company_name}
      />
    </div>
  );
}
