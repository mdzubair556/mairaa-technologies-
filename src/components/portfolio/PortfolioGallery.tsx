"use client";

import { ArrowRight, CheckCircle2, Clock, ExternalLink, Layers, Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BrandingClientsVisual,
  BrandLogoBadge,
  isSingleBrandLogoProject,
} from "@/components/portfolio/BrandingClientsVisual";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

export function PortfolioGallery({
  projects,
  initialSlug,
}: {
  projects: Project[];
  initialSlug?: string;
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProject, setActiveProject] = useState<Project | null>(() =>
    initialSlug ? projects.find((p) => p.slug === initialSlug) || null : null
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ["All", ...unique];
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCat =
        selectedCategory === "All" || p.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.short_description.toLowerCase().includes(q) ||
        p.technologies.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [projects, selectedCategory, searchQuery]);

  return (
    <div>
      {/* Filter & Search Bar */}
      <div className="flex flex-col gap-4 border-y border-[#252525]/10 py-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-medium transition-all",
                selectedCategory === cat
                  ? "bg-[#252525] text-[#FAF9F6]"
                  : "border border-[#252525]/12 bg-white text-[#5D5A55] hover:border-[#B69A70] hover:text-[#252525]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77746F]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search projects..."
            aria-label="Search portfolio projects"
            className="w-full rounded-full border border-[#252525]/12 bg-white py-2.5 pl-10 pr-4 text-sm text-[#252525] placeholder-[#77746F] focus:border-[#B69A70] focus:outline-none"
          />
        </div>
      </div>

      {/* Project Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-[#252525]/10 bg-white p-12 text-center">
          <p className="text-base text-[#5D5A55]">
            No projects matched your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="mt-4 rounded-full border border-[#252525]/15 bg-[#FAF9F6] px-5 py-2 text-sm font-medium text-[#252525] hover:border-[#B69A70]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => {
            const isOngoing = project.status === "ongoing";
            const inlineLogo = isSingleBrandLogoProject(project);
            return (
              <article
                key={project.id || project.slug}
                className={cn(
                  "group flex flex-col overflow-hidden rounded-3xl bg-white transition-all duration-300",
                  isOngoing
                    ? "border border-[#B69A70]/65 shadow-[0_18px_46px_-28px_rgba(37,37,37,0.2)]"
                    : "editorial-surface editorial-surface-hover"
                )}
              >
                {!inlineLogo && (
                  <div className="border-b border-[#252525]/8 bg-[#F1EEE8]">
                    {project.client_brands && project.client_brands.length > 0 ? (
                      <BrandingClientsVisual project={project} compact />
                    ) : project.live_url ? (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${project.title} live website`}
                        className="editorial-image-zoom relative block aspect-[16/10] w-full overflow-hidden bg-white"
                      >
                        <Image
                          src={
                            project.image_url ||
                            "/images/projects/zaaluxe-placeholder.svg"
                          }
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className="object-contain object-center"
                        />
                      </a>
                    ) : (
                      <div
                        className={`editorial-image-zoom relative aspect-[16/10] w-full overflow-hidden ${
                          project.image_url && !project.image_url.endsWith(".svg")
                            ? "bg-[#FAF9F6]"
                            : "bg-[#F1EEE8]"
                        }`}
                      >
                        <Image
                          src={
                            project.image_url ||
                            "/images/projects/zaaluxe-placeholder.svg"
                          }
                          alt={project.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                          className={
                            project.image_url && !project.image_url.endsWith(".svg")
                              ? "object-contain object-center p-5"
                              : "object-cover object-center"
                          }
                        />
                      </div>
                    )}
                  </div>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8F744C]">
                        Project {String(project.display_order || idx + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold",
                          isOngoing
                            ? "bg-[#B69A70] text-white"
                            : "bg-[#DCE8F2] text-[#2C4356]"
                        )}
                      >
                        {isOngoing ? (
                          <>
                            <Clock className="h-3 w-3" />
                            Ongoing Project
                          </>
                        ) : (
                          <>
                            <CheckCircle2 className="h-3 w-3" />
                            Completed
                          </>
                        )}
                      </span>
                    </div>

                    {inlineLogo ? (
                      <div className="mt-4 flex items-start gap-4">
                        <BrandLogoBadge
                          src={project.image_url}
                          alt={project.title}
                          compact
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-medium text-[#77746F]">
                            {project.category}
                          </p>
                          <h2 className="mt-1 font-display text-xl font-semibold text-[#252525]">
                            {project.title}
                          </h2>
                          <p className="mt-2 text-sm leading-relaxed text-[#5D5A55]">
                            {project.short_description}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <p className="mt-2 text-xs font-medium text-[#77746F]">
                          {project.category}
                        </p>

                        <h2 className="mt-1 font-display text-xl font-semibold text-[#252525]">
                          {project.live_url ? (
                            <a
                              href={project.live_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#8F744C]"
                            >
                              {project.title}
                              <ExternalLink className="h-4 w-4 text-[#B69A70]" />
                            </a>
                          ) : (
                            project.title
                          )}
                        </h2>
                        {project.live_url && (
                          <a
                            href={project.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#8F744C] underline decoration-[#B69A70]/60 underline-offset-4 hover:text-[#252525]"
                          >
                            {project.live_url}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}

                        <p className="mt-2.5 text-sm leading-relaxed text-[#5D5A55]">
                          {project.short_description}
                        </p>
                      </>
                    )}

                    {project.deliverables && project.deliverables.length > 0 && (
                      <ul className="mt-4 space-y-1.5 border-t border-[#252525]/8 pt-3.5 text-xs text-[#3F3D3A]">
                        {project.deliverables.slice(0, 3).map((d) => (
                          <li key={d} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B69A70]" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-[#252525]/8 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#252525] transition-colors hover:text-[#8F744C]"
                    >
                      Inspect Project Details
                      <ArrowRight className="h-4 w-4 text-[#B69A70]" />
                    </button>
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[#252525] px-3.5 py-1.5 text-xs font-semibold text-[#FAF9F6] hover:bg-[#141414]"
                      >
                        View Project
                        <ExternalLink className="h-3.5 w-3.5 text-[#B69A70]" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Project Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#252525]/55 p-4 backdrop-blur-sm"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#252525]/12 bg-[#FAF9F6] p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute right-5 top-5 rounded-full border border-[#252525]/12 bg-white p-2 text-[#5D5A55] transition-colors hover:text-[#252525]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="rounded-full bg-[#F1EEE8] px-3 py-1 text-xs font-semibold text-[#252525]">
                {activeProject.category}
              </span>
              <span
                className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold",
                  activeProject.status === "ongoing"
                    ? "bg-[#B69A70] text-white"
                    : "bg-[#DCE8F2] text-[#2C4356]"
                )}
              >
                {activeProject.status === "ongoing"
                  ? "Ongoing Project"
                  : "Completed Project"}
              </span>
            </div>

            {isSingleBrandLogoProject(activeProject) ? (
              <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-[#252525]/10 bg-white p-5 sm:flex-row sm:items-start sm:gap-5">
                <BrandLogoBadge
                  src={activeProject.image_url}
                  alt={activeProject.title}
                />
                <div className="min-w-0 flex-1">
                  <h3
                    id="project-modal-title"
                    className="font-display text-2xl font-semibold text-[#252525]"
                  >
                    {activeProject.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5D5A55]">
                    {activeProject.full_description || activeProject.short_description}
                  </p>
                </div>
              </div>
            ) : (
              <>
                <h3
                  id="project-modal-title"
                  className="mt-4 font-display text-2xl font-semibold text-[#252525]"
                >
                  {activeProject.title}
                </h3>

                <div className="relative mt-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#252525]/10 bg-white">
                  {activeProject.client_brands &&
                  activeProject.client_brands.length > 0 ? (
                    <BrandingClientsVisual project={activeProject} />
                  ) : (
                    <Image
                      src={
                        activeProject.image_url ||
                        "/images/projects/zaaluxe-placeholder.svg"
                      }
                      alt={activeProject.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 672px"
                      className="object-contain"
                    />
                  )}
                </div>

                <p className="mt-5 text-sm leading-relaxed text-[#5D5A55]">
                  {activeProject.full_description || activeProject.short_description}
                </p>
              </>
            )}

            {activeProject.deliverables &&
              activeProject.deliverables.length > 0 && (
                <div className="mt-5 rounded-2xl border border-[#252525]/8 bg-white p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#77746F]">
                    Work Delivered by Mairaa Technologies
                  </p>
                  <ul className="mt-3 space-y-2 text-sm text-[#252525]">
                    {activeProject.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A70]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            {activeProject.client_brands &&
              activeProject.client_brands.length > 0 && (
                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {activeProject.client_brands.map((brand) => (
                    <div
                      key={brand.label}
                      className="rounded-2xl border border-[#252525]/10 bg-white p-4"
                    >
                      <div className="flex items-center gap-2.5 text-xs font-semibold text-[#252525]">
                        {brand.logo ? (
                          <span className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full ring-1 ring-[#B69A70]/50">
                            <Image
                              src={brand.logo}
                              alt={brand.label}
                              fill
                              sizes="28px"
                              className="object-cover"
                            />
                          </span>
                        ) : (
                          <Layers className="h-3.5 w-3.5 shrink-0 text-[#8F744C]" />
                        )}
                        <span>{brand.label}</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5D5A55]">
                        {brand.note}
                      </p>
                    </div>
                  ))}
                </div>
              )}

            <div className="mt-5">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#77746F]">
                Scope &amp; Capabilities
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#252525]/10 bg-white px-3 py-1.5 text-xs font-medium text-[#252525]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#252525]/10 pt-5">
              <Link
                href={`/contact?service=${encodeURIComponent(activeProject.category)}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#252525] px-6 py-3 text-sm font-semibold text-[#FAF9F6] hover:bg-[#141414]"
              >
                Start a Similar Project
                <ArrowRight className="h-4 w-4 text-[#B69A70]" />
              </Link>
              {activeProject.live_url ? (
                <a
                  href={activeProject.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#252525]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#252525] hover:border-[#B69A70]"
                >
                  View Project
                  <ExternalLink className="h-4 w-4 text-[#8F744C]" />
                </a>
              ) : (
                <span className="text-xs text-[#77746F]">
                  Public project URL can be linked via Admin → Projects.
                </span>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
