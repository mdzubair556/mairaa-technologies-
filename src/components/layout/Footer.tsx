import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { ServiceItem, SiteSettings } from "@/types";
import { MairaaLogo } from "./MairaaLogo";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Studio", href: "/about" },
  { label: "Our Work", href: "/#our-work" },
  { label: "Industries We Serve", href: "/industries" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact Us", href: "/contact" },
];

export function Footer({
  settings,
  services,
}: {
  settings: SiteSettings;
  services: ServiceItem[];
}) {
  const year = new Date().getFullYear();
  const whatsappHref = buildWhatsAppUrl(
    settings.whatsapp_number,
    `Hello ${settings.company_name}, I would like to enquire about your digital technology services.`
  );

  const socials = [
    { label: "LinkedIn", href: settings.social_links?.linkedin },
    { label: "Instagram", href: settings.social_links?.instagram },
    { label: "X", href: settings.social_links?.x },
    { label: "GitHub", href: settings.social_links?.github },
  ].filter((s) => Boolean(s.href));

  return (
    <footer className="border-t border-[#252525]/10 bg-[#F1EEE8] pt-20 pb-20 sm:pb-14 text-[#252525]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Studio Identity */}
          <div className="space-y-5 lg:col-span-4">
            <MairaaLogo variant="light" showTagline />
            <p className="max-w-sm text-sm leading-relaxed text-[#5D5A55]">
              {settings.company_name} is an international digital technology and
              creative transformation studio helping ambitious brands grow
              through intelligent automation, thoughtful design, and resilient
              software.
            </p>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F744C]">
              {settings.tagline}
            </p>
            {socials.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-2">
                {socials.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[#252525]/12 bg-white px-3.5 py-1.5 text-xs font-medium text-[#252525] transition-colors hover:border-[#B69A70] hover:text-[#8F744C]"
                  >
                    {item.label}
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#77746F]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#3F3D3A] transition-colors hover:text-[#8F744C]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/admin/login"
                  className="text-sm text-[#77746F] transition-colors hover:text-[#252525]"
                >
                  Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#77746F]">
              Practice Areas
            </h3>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-[#3F3D3A] transition-colors hover:text-[#8F744C]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Direct Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#77746F]">
              Studio & Enquiries
            </h3>
            <ul className="mt-5 space-y-4 text-sm text-[#3F3D3A]">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8F744C]" />
                <a
                  href={`mailto:${settings.company_email}`}
                  className="transition-colors hover:text-[#8F744C] break-all"
                >
                  {settings.company_email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8F744C]" />
                <a
                  href={`tel:${settings.phone_number.replace(/\s+/g, "")}`}
                  className="transition-colors hover:text-[#8F744C]"
                >
                  {settings.phone_number}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" />
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-emerald-800"
                >
                  Chat on WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#77746F]" />
                <span className="leading-relaxed">{settings.company_address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#252525]/10 pt-8 text-xs text-[#77746F] sm:flex-row sm:pr-40">
          <p>
            © {year} {settings.company_name}. Crafted with clarity and purpose.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#252525]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="transition-colors hover:text-[#252525]"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
