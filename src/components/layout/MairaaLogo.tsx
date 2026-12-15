import { useId } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function MairaaLogo({
  showSubtitle = false,
  showTagline = false,
  href = "/",
  variant = "light",
}: {
  showSubtitle?: boolean;
  showTagline?: boolean;
  href?: string;
  variant?: "light" | "dark";
}) {
  const isDark = variant === "dark";
  const uid = useId().replace(/:/g, "");
  const gradLeftId = `${uid}-m-left`;
  const gradInnerId = `${uid}-m-inner`;
  const gradMidId = `${uid}-m-mid`;
  const gradRightId = `${uid}-m-right`;
  const shadowId = `${uid}-m-shadow`;

  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3.5 focus:outline-none"
      aria-label="MAIRAA TECHNOLOGIES Home"
    >
      <div
        className={cn(
          "relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-all duration-300 group-hover:scale-[1.03]",
          isDark
            ? "border-white/15 bg-[#121520] shadow-[0_8px_22px_-12px_rgba(0,0,0,0.75)] group-hover:border-[#B69A70]/60"
            : "border-[#252525]/10 bg-white shadow-[0_6px_18px_-10px_rgba(37,37,37,0.22)] group-hover:border-[#B69A70]/70"
        )}
      >
        <svg
          viewBox="0 0 100 100"
          className="h-7.5 w-7.5"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={gradLeftId}
              x1="18"
              y1="66"
              x2="47"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#1E5AE0" />
              <stop offset="55%" stopColor="#1B8CEB" />
              <stop offset="100%" stopColor="#26C2F2" />
            </linearGradient>

            <linearGradient
              id={gradInnerId}
              x1="46"
              y1="25"
              x2="51"
              y2="65"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#1565D8" />
              <stop offset="100%" stopColor="#1E3F9E" />
            </linearGradient>

            <linearGradient
              id={gradMidId}
              x1="50"
              y1="65"
              x2="78"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#2457D6" />
              <stop offset="52%" stopColor="#4B2ED5" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>

            <linearGradient
              id={gradRightId}
              x1="78"
              y1="22"
              x2="78"
              y2="78"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#6524D2" />
              <stop offset="58%" stopColor="#8A24C8" />
              <stop offset="100%" stopColor="#C8269D" />
            </linearGradient>

            <filter
              id={shadowId}
              x="-15%"
              y="-15%"
              width="130%"
              height="130%"
            >
              <feDropShadow
                dx="0"
                dy="2"
                stdDeviation="1.8"
                floodColor="#0E172A"
                floodOpacity="0.18"
              />
            </filter>
          </defs>

          {/* Back right vertical rounded leg (extends slightly lower like the uploaded mark) */}
          <line
            x1="77"
            y1="26"
            x2="77"
            y2="74"
            stroke={`url(#${gradRightId})`}
            strokeWidth="15"
            strokeLinecap="round"
          />

          {/* Subtle fold crease shadow on top-right pillar */}
          <path
            d="M69.5 34.5 L84.5 24.5 L84.5 33.5 L69.5 43.5 Z"
            fill="#1D1148"
            fillOpacity="0.16"
          />

          {/* Inner downward ribbon fold (tucked behind left peak and front valley) */}
          <line
            x1="45.5"
            y1="28.5"
            x2="51"
            y2="63"
            stroke={`url(#${gradInnerId})`}
            strokeWidth="14.5"
            strokeLinecap="round"
          />

          {/* Front middle ascending ribbon segment */}
          <line
            x1="51"
            y1="63"
            x2="77"
            y2="26"
            stroke={`url(#${gradMidId})`}
            strokeWidth="15"
            strokeLinecap="round"
            filter={`url(#${shadowId})`}
          />

          {/* Front left ascending ribbon segment */}
          <line
            x1="20"
            y1="63"
            x2="45.5"
            y2="28.5"
            stroke={`url(#${gradLeftId})`}
            strokeWidth="15"
            strokeLinecap="round"
            filter={`url(#${shadowId})`}
          />
        </svg>
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-sm sm:text-[15.5px] font-bold tracking-[0.17em]",
            isDark ? "text-white" : "text-[#252525]"
          )}
        >
          MAIRAA
        </span>
        <span
          className={cn(
            "mt-1 text-[10px] font-semibold tracking-[0.25em] transition-colors",
            isDark
              ? "text-zinc-400 group-hover:text-[#B69A70]"
              : "text-[#77746F] group-hover:text-[#8F744C]"
          )}
        >
          {showSubtitle ? "TECHNOLOGIES PVT" : "TECHNOLOGIES"}
        </span>
        {showTagline ? (
          <span
            className={cn(
              "mt-1.5 flex items-center gap-1.5 text-[8.5px] font-semibold uppercase tracking-[0.26em]",
              isDark ? "text-[#B69A70]" : "text-[#8F744C]"
            )}
          >
            <span
              className={cn(
                "h-px w-2.5",
                isDark ? "bg-[#B69A70]/60" : "bg-[#B69A70]"
              )}
            />
            IDEAS TO GROWTH
            <span
              className={cn(
                "h-px w-2.5",
                isDark ? "bg-[#B69A70]/60" : "bg-[#B69A70]"
              )}
            />
          </span>
        ) : null}
      </div>
    </Link>
  );
}
