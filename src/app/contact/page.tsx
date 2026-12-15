import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import { ContactForm } from "@/components/contact/ContactForm";
import { PublicShell } from "@/components/layout/PublicShell";
import { STUDIO_PHOTOGRAPHY } from "@/lib/data/studio-media";
import { getPublishedServices, getSiteSettings } from "@/lib/supabase/queries";
import { buildWhatsAppUrl } from "@/lib/utils";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start your AI automation, software development, e-commerce, digital marketing, or branding project with Mairaa Technologies.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; budget?: string }>;
}) {
  const [{ service, budget }, services, settings] = await Promise.all([
    searchParams,
    getPublishedServices(),
    getSiteSettings(),
  ]);

  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hello ${settings.company_name}, I would like to discuss a new project.`
  );

  return (
    <PublicShell>
      <section className="relative overflow-hidden bg-[#FAF9F6] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
              Start a Conversation
            </span>
            <h1 className="font-display text-4xl font-semibold tracking-[-0.025em] text-[#252525] sm:text-5xl leading-[1.1]">
              Let&apos;s Architect Your Next Digital Breakthrough.
            </h1>
            <p className="text-lg text-[#5D5A55]">
              Share your project scope or automation goals. Whether you are
              launching from scratch or modernizing existing operations, we will
              respond with clear next steps.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Contact Details */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="editorial-image-zoom relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#252525]/10 bg-[#F1EEE8]">
                <Image
                  src={STUDIO_PHOTOGRAPHY.contactStudio.src}
                  alt={STUDIO_PHOTOGRAPHY.contactStudio.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>

              <div className="editorial-surface rounded-3xl p-6 space-y-6">
                <h2 className="font-display text-xl font-semibold text-[#252525]">
                  Direct Channels
                </h2>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1EEE8] text-[#8F744C]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#77746F]">
                        Email
                      </p>
                      <a
                        href={`mailto:${settings.company_email}`}
                        className="mt-0.5 block font-medium text-[#252525] hover:text-[#8F744C] break-all"
                      >
                        {settings.company_email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCE8F2] text-[#2C4356]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#77746F]">
                        Phone
                      </p>
                      <a
                        href={`tel:${settings.phone_number.replace(/\s+/g, "")}`}
                        className="mt-0.5 block font-medium text-[#252525] hover:text-[#8F744C]"
                      >
                        {settings.phone_number}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#77746F]">
                        WhatsApp Business
                      </p>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-0.5 block font-medium text-emerald-800 hover:underline"
                      >
                        Open Instant WhatsApp Chat →
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1EEE8] text-[#5D5A55]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#77746F]">
                        Headquarters
                      </p>
                      <p className="mt-0.5 text-[#5D5A55]">
                        {settings.company_address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 border-t border-[#252525]/8 pt-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1EEE8] text-[#5D5A55]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#77746F]">
                        Response SLA
                      </p>
                      <p className="mt-0.5 text-[#5D5A55]">
                        Monday – Saturday • Enquiries answered within 24 hours.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Enquiry Form */}
            <div className="lg:col-span-8">
              <ContactForm
                services={services}
                whatsappNumber={settings.whatsapp_number}
                initialService={service}
                initialBudget={budget}
              />
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
