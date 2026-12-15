import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import { ContactForm } from "@/components/contact/ContactForm";
import { STUDIO_PHOTOGRAPHY } from "@/lib/data/studio-media";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { ServiceItem, SiteSettings } from "@/types";

export function HomeContactSection({
  services,
  settings,
}: {
  services: ServiceItem[];
  settings: SiteSettings;
}) {
  const whatsappUrl = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hello ${settings.company_name}, I would like to discuss a new project.`
  );

  return (
    <section
      id="enquire"
      className="relative border-t border-[#252525]/8 bg-[#FAF9F6] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
          {/* Left Studio Invitation & Photo */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-7">
            <div className="space-y-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
                Project Enquiry
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-[#252525] sm:text-4xl leading-[1.15]">
                Let&apos;s Discuss Your Next Digital Initiative.
              </h2>
              <p className="text-base leading-relaxed text-[#5D5A55]">
                Tell us what you are building or looking to automate. Our team
                reviews every brief personally and responds within one business
                day.
              </p>
            </div>

            <div className="space-y-5">
              <div className="rounded-[24px] border border-[#252525]/8 bg-[#F1EEE8]/85 p-3">
                <div className="editorial-image-zoom relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#252525]/8 bg-white">
                  <Image
                    src={STUDIO_PHOTOGRAPHY.contactStudio.src}
                    alt={STUDIO_PHOTOGRAPHY.contactStudio.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>

              <div className="space-y-3.5 rounded-3xl border border-[#252525]/10 bg-white p-6 text-sm shadow-[0_14px_34px_-24px_rgba(37,37,37,0.16)]">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-[#8F744C]" />
                  <a
                    href={`mailto:${settings.company_email}`}
                    className="font-medium text-[#252525] hover:text-[#8F744C] break-all"
                  >
                    {settings.company_email}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#8F744C]" />
                  <a
                    href={`tel:${settings.phone_number.replace(/\s+/g, "")}`}
                    className="font-medium text-[#252525] hover:text-[#8F744C]"
                  >
                    {settings.phone_number}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 shrink-0 text-emerald-700" />
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-emerald-800 hover:underline"
                  >
                    Start an Instant WhatsApp Conversation →
                  </a>
                </div>
                <div className="flex items-start gap-3 border-t border-[#252525]/8 pt-3 text-[#5D5A55]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#77746F]" />
                  <span>{settings.company_address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Live Enquiry Form */}
          <div className="lg:col-span-7 flex flex-col">
            <ContactForm
              services={services}
              whatsappNumber={settings.whatsapp_number}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
