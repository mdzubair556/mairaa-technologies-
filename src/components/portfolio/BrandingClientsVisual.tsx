import Image from "next/image";
import type { Project } from "@/types";

const SINGLE_BRAND_LOGO_SLUGS = new Set([
  "splendid70-apartments",
  "kinetic-ev-digital-promotion",
  "kelsonclassico-mens-wear",
  "kelson-premium",
]);

const SINGLE_BRAND_LOGO_IDS = new Set([
  "proj-splendid70",
  "proj-kinetic-ev",
  "proj-kelsonclassico",
  "proj-kelson-premium",
]);

/** Returns true for single-brand projects whose emblem logo should use the Project 04 badge sizing inline. */
export function isSingleBrandLogoProject(project: Project): boolean {
  const src = project.image_url || "";
  if (src.endsWith(".svg")) return false;
  return (
    SINGLE_BRAND_LOGO_SLUGS.has(project.slug) ||
    SINGLE_BRAND_LOGO_IDS.has(project.id)
  );
}

export function BrandLogoBadge({
  src,
  alt,
  fallbackText,
  compact = false,
  className = "",
}: {
  src?: string | null;
  alt: string;
  fallbackText?: string;
  compact?: boolean;
  className?: string;
}) {
  const sizeClass = compact ? "h-14 w-14" : "h-20 w-20 sm:h-24 sm:w-24";

  if (!src) {
    const initials =
      fallbackText ||
      alt
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase())
        .join("");

    return (
      <div
        aria-label={alt}
        className={`relative flex shrink-0 items-center justify-center rounded-full border border-[#B69A70]/60 bg-[#FAF9F6] text-center font-display font-semibold tracking-wider text-[#8F744C] ring-2 ring-[#B69A70]/35 shadow-[0_10px_22px_-10px_rgba(37,37,37,0.3)] ${sizeClass} ${
          compact ? "text-sm" : "text-lg sm:text-xl"
        } ${className}`}
      >
        {initials}
      </div>
    );
  }

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full ring-2 ring-[#B69A70]/45 shadow-[0_10px_22px_-10px_rgba(37,37,37,0.45)] ${sizeClass} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 80px, 112px"
        className="object-cover"
      />
    </div>
  );
}

export function BrandingClientsVisual({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  const brands = project.client_brands || [];

  return (
    <div
      className={`flex aspect-[16/10] w-full flex-col justify-between bg-[#F1EEE8] ${
        compact ? "p-3" : "p-4 sm:p-6"
      }`}
    >
      <div
        className={`flex h-full flex-col justify-between rounded-2xl border border-[#252525]/10 bg-white ${
          compact ? "p-3" : "p-4 sm:p-5"
        }`}
      >
        <div className="flex items-center justify-between gap-2 border-b border-[#252525]/8 pb-2.5">
          <span
            className={`font-semibold uppercase tracking-[0.16em] text-[#8F744C] ${
              compact ? "text-[9px]" : "text-[10px] sm:text-[11px]"
            }`}
          >
            {compact
              ? "Brand Identity • 2 Client Brands"
              : "Project 04 • Brand Identity & Promotions (2 Separate Client Brands)"}
          </span>
          {!compact && (
            <span className="shrink-0 rounded-full bg-[#DCE8F2] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#2C4356]">
              Completed
            </span>
          )}
        </div>

        <div className={`grid flex-1 grid-cols-2 ${compact ? "mt-2.5 gap-2.5" : "mt-4 gap-4"}`}>
          {brands.map((brand, idx) => {
            const hasLogo = Boolean(brand.logo);
            return (
              <div
                key={brand.label}
                className={`flex flex-col items-center justify-center rounded-xl text-center ${
                  compact ? "p-2.5" : "p-4 sm:p-5"
                } ${
                  hasLogo
                    ? "border border-[#252525]/10 bg-[#FAF9F6] shadow-[0_8px_24px_-18px_rgba(37,37,37,0.22)]"
                    : "border border-dashed border-[#B69A70] bg-[#FAF9F6]"
                }`}
              >
                <span
                  className={`rounded-full font-semibold uppercase tracking-[0.14em] ${
                    compact ? "px-2 py-0.5 text-[8px]" : "px-2.5 py-0.5 text-[9px] sm:text-[10px]"
                  } ${
                    idx === 0
                      ? "bg-[#F1EEE8] text-[#8F744C]"
                      : "bg-[#DCE8F2] text-[#2C4356]"
                  }`}
                >
                  {hasLogo ? `Client 0${idx + 1}` : `Branding Client 0${idx + 1}`}
                </span>

                {brand.logo ? (
                  <BrandLogoBadge
                    src={brand.logo}
                    alt={brand.label}
                    compact={compact}
                    className={compact ? "mt-2" : "mt-3.5"}
                  />
                ) : (
                  <div
                    className={`flex items-center justify-center rounded-full border border-[#252525]/12 bg-white text-center font-semibold text-[#77746F] ${
                      compact
                        ? "mt-2 h-14 w-14 text-[8px]"
                        : "mt-3.5 h-20 w-20 sm:h-24 sm:w-24 text-[10px]"
                    }`}
                  >
                    <span>
                      CLIENT 0{idx + 1}
                      <br />
                      LOGO
                    </span>
                  </div>
                )}

                <p
                  className={`font-display font-semibold text-[#252525] leading-tight ${
                    compact
                      ? "mt-2 text-[11px]"
                      : "mt-3 text-sm sm:text-base"
                  }`}
                >
                  {hasLogo ? brand.label : "Brand Identity Slot"}
                </p>

                {!compact && (
                  <p className="mt-1 line-clamp-2 max-w-[210px] text-[11px] leading-snug text-[#5D5A55]">
                    {hasLogo
                      ? brand.note
                      : "Awaiting client logo & assets"}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
