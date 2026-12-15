import {
  CheckCircle2,
  Globe2,
  Receipt,
  ShoppingBag,
  Smartphone,
  TrendingUp,
  Workflow,
} from "lucide-react";
import Image from "next/image";
import { SERVICE_VISUALS } from "@/lib/data/studio-media";

export function ServiceVisualShowcase({
  slug,
}: {
  slug: string;
  compact?: boolean;
}) {
  const meta =
    SERVICE_VISUALS[slug] || SERVICE_VISUALS["ai-business-automation"];

  if (slug === "ai-business-automation") {
    return (
      <div className="rounded-[28px] border border-[#252525]/8 bg-[#F1EEE8]/85 p-3 sm:p-4 shadow-[0_24px_56px_-34px_rgba(37,37,37,0.2)]">
        <div className="editorial-image-zoom relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#252525]/10 bg-white">
          <Image
            src={meta.image}
            alt={meta.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        <div className="mt-3 sm:mt-4 rounded-2xl border border-[#252525]/8 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252525]/8 pb-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#DCE8F2] text-[#2C4356]">
                <Workflow className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#252525]">
                  Automation Architecture
                </p>
                <p className="text-[11px] text-[#77746F]">
                  AI Chatbots • Workflow Pipelines • API Sync
                </p>
              </div>
            </div>
            <span className="rounded-full bg-[#F1EEE8] px-3 py-1 text-[11px] font-semibold text-[#8F744C]">
              Custom Built
            </span>
          </div>

          <div className="mt-3.5 grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl bg-[#FAF9F6] px-2.5 py-2.5">
              <p className="text-[10px] uppercase tracking-wider text-[#77746F]">
                Intake
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#252525]">
                AI Chatbots
              </p>
            </div>
            <div className="rounded-xl bg-[#FAF9F6] px-2.5 py-2.5">
              <p className="text-[10px] uppercase tracking-wider text-[#77746F]">
                Integration
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#252525]">
                CRM &amp; APIs
              </p>
            </div>
            <div className="rounded-xl bg-[#DCE8F2]/65 px-2.5 py-2.5">
              <p className="text-[10px] uppercase tracking-wider text-[#2C4356]">
                Output
              </p>
              <p className="mt-0.5 text-xs font-semibold text-[#252525]">
                Reporting
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "digital-marketing") {
    return (
      <div className="rounded-[28px] border border-[#252525]/8 bg-white p-3 sm:p-4 shadow-[0_24px_56px_-34px_rgba(37,37,37,0.2)]">
        <div className="editorial-image-zoom relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#252525]/10 bg-[#F1EEE8]">
          <Image
            src={meta.image}
            alt={meta.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        <div className="mt-3 sm:mt-4 rounded-2xl border border-[#252525]/8 bg-[#FAF9F6] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252525]/8 pb-3.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1EEE8] text-[#8F744C]">
                <TrendingUp className="h-4 w-4" />
              </span>
              <div>
                <p className="text-xs font-semibold text-[#252525]">
                  Digital Marketing &amp; Online Promotions
                </p>
                <p className="text-[11px] text-[#77746F]">
                  SEO • Google Ads • Social Media Management
                </p>
              </div>
            </div>
            <span className="rounded-full bg-[#DCE8F2] px-3 py-1 text-[11px] font-semibold text-[#2C4356]">
              Campaigns
            </span>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2 text-xs text-[#252525]">
            <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 border border-[#252525]/6">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#8F744C]" />
              <span>Search Engine Optimization &amp; Google Ads</span>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 border border-[#252525]/6">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#8F744C]" />
              <span>Meta Ads &amp; Social Media Promotions</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "branding-creative-design") {
    return (
      <div className="rounded-[28px] border border-[#252525]/8 bg-[#F1EEE8]/85 p-3 sm:p-4 shadow-[0_24px_56px_-34px_rgba(37,37,37,0.2)]">
        <div className="grid grid-cols-12 gap-3 sm:gap-4">
          <div className="col-span-7 editorial-image-zoom relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#252525]/10 bg-white">
            <Image
              src={meta.image}
              alt={meta.imageAlt}
              fill
              sizes="(max-width: 1024px) 60vw, 30vw"
              className="object-cover object-center"
            />
          </div>
          <div className="col-span-5 editorial-image-zoom relative aspect-[4/3] sm:aspect-auto w-full overflow-hidden rounded-2xl border border-[#252525]/10 bg-white">
            <Image
              src={meta.secondaryImage || meta.image}
              alt={meta.secondaryAlt || meta.imageAlt}
              fill
              sizes="(max-width: 1024px) 40vw, 22vw"
              className="object-cover object-center"
            />
          </div>
        </div>

        <div className="mt-3 sm:mt-4 rounded-2xl border border-[#252525]/8 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-baseline gap-4">
              <span className="font-display text-3xl font-bold tracking-tight text-[#252525]">
                Aa Bb
              </span>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F744C]">
                  Brand Identity &amp; Promotional Design
                </p>
                <p className="text-xs text-[#77746F]">
                  Logos, brand materials, marketing creatives &amp; reels
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-6 w-6 rounded-full border border-[#252525]/15 bg-[#FAF9F6]" title="Warm Ivory" />
              <span className="h-6 w-6 rounded-full bg-[#252525]" title="Charcoal" />
              <span className="h-6 w-6 rounded-full bg-[#B69A70]" title="Muted Bronze" />
              <span className="h-6 w-6 rounded-full bg-[#DCE8F2]" title="Soft Blue" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "ecommerce-solutions") {
    return (
      <div className="rounded-[28px] border border-[#252525]/8 bg-[#DCE8F2]/55 p-3 sm:p-4 shadow-[0_24px_56px_-34px_rgba(37,37,37,0.2)]">
        <div className="grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-12 sm:items-stretch">
          <div className="editorial-image-zoom relative aspect-[4/3] sm:aspect-auto sm:min-h-[270px] sm:col-span-7 overflow-hidden rounded-2xl border border-[#252525]/10 bg-white">
            <Image
              src={meta.image}
              alt={meta.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 35vw"
              className="object-cover object-center"
            />
          </div>

          <div className="sm:col-span-5 flex flex-col justify-between rounded-2xl border border-[#252525]/8 bg-white p-5">
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#F1EEE8] text-[#8F744C]">
                  <ShoppingBag className="h-4 w-4" />
                </span>
                <span className="rounded-full bg-[#DCE8F2] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#2C4356]">
                  E-Commerce
                </span>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#77746F]">
                  Online Storefronts
                </p>
                <p className="mt-1 font-display text-base font-semibold text-[#252525]">
                  Complete Online Shopping Experience
                </p>
              </div>
              <div className="space-y-2 border-t border-[#252525]/8 pt-3 text-xs text-[#5D5A55]">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#8F744C]" />
                  <span>Catalog &amp; Cart Experience</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#8F744C]" />
                  <span>Payments &amp; Order Management</span>
                </div>
              </div>
            </div>
            <div className="mt-4 rounded-full bg-[#252525] py-2.5 text-center text-xs font-semibold text-[#FAF9F6]">
              Built for Shoppers
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === "web-mobile-app-development") {
    return (
      <div className="rounded-[28px] border border-[#252525]/8 bg-[#F1EEE8]/85 p-3 sm:p-4 shadow-[0_24px_56px_-34px_rgba(37,37,37,0.2)]">
        <div className="editorial-image-zoom relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#252525]/10 bg-white">
          <Image
            src={meta.image}
            alt={meta.imageAlt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
        </div>

        <div className="mt-3 sm:mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#252525]/8 bg-white p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#252525]">
              <Globe2 className="h-4 w-4 text-[#8F744C]" />
              <span>Website Development</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#77746F]">
              Business websites, responsive layouts &amp; custom web apps.
            </p>
          </div>
          <div className="rounded-2xl border border-[#252525]/10 bg-[#252525] p-4 text-[#FAF9F6]">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <Smartphone className="h-4 w-4 text-[#B69A70]" />
              <span>Mobile &amp; API Systems</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-[#D8D3CA]">
              Android applications, APIs &amp; reliable cloud hosting.
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Billing & Business Software
  return (
    <div className="rounded-[28px] border border-[#252525]/8 bg-white p-3 sm:p-4 shadow-[0_24px_56px_-34px_rgba(37,37,37,0.2)]">
      <div className="editorial-image-zoom relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#252525]/10 bg-[#F1EEE8]">
        <Image
          src={meta.image}
          alt={meta.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center"
        />
      </div>

      <div className="mt-3 sm:mt-4 rounded-2xl border border-[#252525]/8 bg-[#FAF9F6] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#252525]/8 pb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1EEE8] text-[#8F744C]">
              <Receipt className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-[#252525]">
                Billing &amp; Business Software
              </p>
              <p className="text-[11px] text-[#77746F]">
                GST Invoicing • POS Systems • Inventory Management
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[#DCE8F2] px-2.5 py-1 text-[11px] font-semibold text-[#2C4356]">
            GST Ready
          </span>
        </div>

        <div className="mt-3.5 flex items-center justify-between text-xs text-[#5D5A55]">
          <span>Sales &amp; Purchase Tracking</span>
          <span className="font-semibold text-[#252525]">
            Thermal / A4 PDF Export
          </span>
        </div>
      </div>
    </div>
  );
}
