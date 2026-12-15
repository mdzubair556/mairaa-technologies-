import type { Metadata } from "next";
import { PublicShell } from "@/components/layout/PublicShell";
import { getSiteSettings } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions for Mairaa Technologies.",
};

export default async function TermsPage() {
  const settings = await getSiteSettings();

  return (
    <PublicShell>
      <section className="bg-[#FAF9F6] py-16 sm:py-24">
        <div className="mx-auto max-w-4xl space-y-8 px-4 sm:px-6 lg:px-8">
          <div className="space-y-3 border-b border-[#252525]/10 pb-8">
            <span className="text-xs font-semibold uppercase tracking-widest text-[#8F744C]">
              Legal Terms
            </span>
            <h1 className="font-display text-4xl font-semibold text-[#252525]">
              Terms &amp; Conditions
            </h1>
            <p className="text-sm text-[#77746F]">
              Effective Date: December 2026 • {settings.company_name}
            </p>
          </div>

          <div className="space-y-7 text-sm leading-relaxed text-[#5D5A55]">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#252525]">
                1. Scope of Information &amp; Demonstration Builds
              </h2>
              <p className="mt-2">
                Portfolio items labeled as Demonstration Builds or Reference
                Showcases illustrate technical capabilities and architectural
                patterns of {settings.company_name}. Commercial engagements are
                governed by formal written Statements of Work (SOW).
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#252525]">
                2. Intellectual Property
              </h2>
              <p className="mt-2">
                All branding, custom UI, copy, and source code on this website
                belong to {settings.company_name} unless otherwise specified.
                Client project IP ownership is transferred according to the
                executed project agreement upon milestone settlement.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#252525]">
                3. Acceptable Use
              </h2>
              <p className="mt-2">
                Automated scraping, spam submissions, or unauthorized attempts to
                access administrative endpoints are strictly prohibited and
                monitored.
              </p>
            </div>

            <div>
              <h2 className="font-display text-xl font-semibold text-[#252525]">
                4. Contact
              </h2>
              <p className="mt-2">
                For questions regarding these terms, reach out to{" "}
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
