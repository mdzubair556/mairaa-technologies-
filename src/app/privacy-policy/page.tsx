import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { getSiteSettings } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Mairaa Technologies.",
};

export default async function PrivacyPolicyPage() {
  const settings = await getSiteSettings();

  return (
    <PublicShell>
      <section className="bg-[#FAF9F6] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="space-y-3 border-b border-[#252525]/10 pb-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8F744C]">
              Legal &amp; Data Protection
            </span>
            <h1 className="font-display text-4xl font-semibold text-[#252525]">
              Privacy Policy
            </h1>
            <p className="text-sm text-[#77746F]">
              Effective Date: December 2026 • {settings.company_name}
            </p>
          </div>

          <div className="space-y-7 text-sm leading-relaxed text-[#5D5A55]">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#252525]">
                1. Information We Collect
              </h2>
              <p className="mt-2">
                When you submit an enquiry through our contact form, we collect
                your name, company name, email address, phone/WhatsApp number,
                selected service, estimated budget, and project description so
                our solutions team can respond accurately.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#252525]">
                2. How We Use Your Information
              </h2>
              <p className="mt-2">
                Enquiry information is used strictly to evaluate your project
                scope, communicate with you regarding requested services, and
                improve platform security and spam prevention. We never sell or
                rent your contact data to third parties.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#252525]">
                3. Data Storage &amp; Security
              </h2>
              <p className="mt-2">
                Lead records and website content are stored in PostgreSQL via
                Supabase with Row Level Security (RLS), encrypted transport
                (HTTPS/TLS), server-side validation, and role-based admin
                access controls.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#252525]">
                4. Your Rights &amp; Contact
              </h2>
              <p className="mt-2">
                You may request access, correction, or deletion of your enquiry
                records at any time by contacting us at{" "}
                <a
                  href={`mailto:${settings.company_email}`}
                  className="font-medium text-[#8F744C] hover:underline"
                >
                  {settings.company_email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
