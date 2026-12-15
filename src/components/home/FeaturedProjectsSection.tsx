"use client";

import { ArrowRight, ArrowUpRight, CheckCircle2, Clock, ExternalLink, Layers } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/animations/Reveal";
import { BrandingClientsVisual } from "@/components/portfolio/BrandingClientsVisual";
import type { Project } from "@/types";

function StatusBadge({ status }: { status?: "completed" | "ongoing" }) {
  const isOngoing = status === "ongoing";
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${
        isOngoing
          ? "bg-[#B69A70] text-white"
          : "bg-[#DCE8F2] text-[#2C4356]"
      }`}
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
  );
}

function ProjectVisual({
  project,
  sizes,
}: {
  project: Project;
  sizes: string;
}) {
  if (project.client_brands && project.client_brands.length > 0) {
    return <BrandingClientsVisual project={project} />;
  }

  const src = project.image_url || "/images/projects/zaaluxe-placeholder.svg";
  const isLivePhoto = Boolean(project.live_url) && !src.endsWith(".svg");
  const isRasterBrandMark = !project.live_url && !src.endsWith(".svg");

  const inner = (
    <div
      className={`editorial-image-zoom relative aspect-[16/10] w-full overflow-hidden ${
        isLivePhoto ? "bg-white" : isRasterBrandMark ? "bg-[#FAF9F6]" : "bg-[#F1EEE8]"
      }`}
    >
      <Image
        src={src}
        alt={project.title}
        fill
        sizes={sizes}
        className={
          isLivePhoto
            ? "object-contain object-center"
            : isRasterBrandMark
              ? "object-contain object-center p-5 sm:p-7"
              : "object-cover object-center"
        }
      />
    </div>
  );

  if (project.live_url) {
    return (
      <a
        href={project.live_url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${project.title} live website`}
        className="block w-full"
      >
        {inner}
      </a>
    );
  }

  return inner;
}

function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#252525]/8 pt-4">
      <Link
        href={`/portfolio?project=${encodeURIComponent(project.slug)}`}
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#252525] transition-colors hover:text-[#8F744C]"
      >
        Inspect Project Brief
        <ArrowRight className="h-4 w-4 text-[#B69A70]" />
      </Link>
      {project.live_url && (
        <a
          href={project.live_url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-[#252525] px-4 py-2 text-xs font-semibold text-[#FAF9F6] transition-colors hover:bg-[#141414]"
        >
          View Project
          <ExternalLink className="h-3.5 w-3.5 text-[#B69A70]" />
        </a>
      )}
    </div>
  );
}

export function FeaturedProjectsSection({ projects }: { projects: Project[] }) {
  const ordered = [...projects].sort(
    (a, b) => (a.display_order || 0) - (b.display_order || 0)
  );

  const project01 = ordered[0];
  const project02 = ordered[1];
  const project03 = ordered[2];
  const project04 = ordered[3];
  const project05 = ordered[4];
  const project06 = ordered[5];
  const extraProjects = ordered.slice(6);

  return (
    <section
      id="our-work"
      className="relative scroll-mt-24 bg-[#FAF9F6] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <Reveal className="flex flex-col gap-5 border-b border-[#252525]/10 pb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.22em] text-[#8F744C]">
              Our Work &amp; Achievements
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.02em] text-[#252525] sm:text-4xl">
              Completed Client Projects &amp; Active Campaigns.
            </h2>
            <p className="text-base text-[#5D5A55]">
              A transparent showcase of websites, e-commerce platforms, client
              branding, real estate marketing, and ongoing EV promotion delivered
              by Mairaa Technologies.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-[#252525]/15 bg-white px-5 py-2.5 text-sm font-semibold text-[#252525] transition-all hover:border-[#B69A70]"
          >
            Open Full Portfolio View
            <ArrowUpRight className="h-4 w-4 text-[#8F744C] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Reveal>

        <div className="mt-12 space-y-10">
          {/* PROJECT 01 — Lead Horizontal Spotlight (ZaaLuxe) */}
          {project01 && (
            <Reveal delay={0.04}>
              <article className="group editorial-surface editorial-surface-hover overflow-hidden rounded-3xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#252525]/8 bg-[#F1EEE8]">
                    <ProjectVisual
                      project={project01}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </div>

                  <div className="lg:col-span-5 flex h-full flex-col justify-between p-7 sm:p-9">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F744C]">
                          Project 01
                        </span>
                        <StatusBadge status={project01.status} />
                      </div>

                      <div>
                        <p className="text-xs font-medium text-[#77746F]">
                          {project01.category}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-semibold text-[#252525] sm:text-3xl">
                          {project01.live_url ? (
                            <a
                              href={project01.live_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 transition-colors hover:text-[#8F744C]"
                            >
                              {project01.title}
                              <ExternalLink className="h-5 w-5 text-[#B69A70]" />
                            </a>
                          ) : (
                            project01.title
                          )}
                        </h3>
                        {project01.live_url && (
                          <a
                            href={project01.live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#8F744C] underline decoration-[#B69A70]/60 underline-offset-4 hover:text-[#252525]"
                          >
                            {project01.live_url}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>

                      <p className="text-sm leading-relaxed text-[#5D5A55]">
                        {project01.full_description ||
                          project01.short_description}
                      </p>

                      {project01.deliverables &&
                        project01.deliverables.length > 0 && (
                          <div className="rounded-2xl bg-[#FAF9F6] p-4 space-y-2">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#77746F]">
                              Work Completed by Mairaa Technologies
                            </p>
                            <ul className="space-y-1.5 text-sm text-[#252525]">
                              {project01.deliverables.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A70]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                    </div>

                    <ProjectActions project={project01} />
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* PROJECTS 02 & 03 — Aligned 2-Column Website Showcase Pair */}
          {(project02 || project03) && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
              {[
                { project: project02, num: "02" },
                { project: project03, num: "03" },
              ].map(
                ({ project, num }, idx) =>
                  project && (
                    <Reveal key={project.id} delay={0.05 + idx * 0.03} className="lg:col-span-6 flex">
                      <article className="group editorial-surface editorial-surface-hover flex w-full flex-col overflow-hidden rounded-3xl">
                        <div className="border-b border-[#252525]/8">
                          <ProjectVisual
                            project={project}
                            sizes="(max-width: 1024px) 100vw, 50vw"
                          />
                        </div>

                        <div className="flex flex-1 flex-col justify-between p-7">
                          <div className="space-y-4">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8F744C]">
                                Project {num}
                              </span>
                              <StatusBadge status={project.status} />
                            </div>

                            <div>
                              <p className="text-xs font-medium text-[#77746F]">
                                {project.category}
                              </p>
                              <h3 className="mt-1 font-display text-2xl font-semibold text-[#252525]">
                                {project.live_url ? (
                                  <a
                                    href={project.live_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 transition-colors hover:text-[#8F744C]"
                                  >
                                    {project.title}
                                    <ExternalLink className="h-4 w-4 text-[#B69A70]" />
                                  </a>
                                ) : (
                                  project.title
                                )}
                              </h3>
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
                            </div>

                            <p className="text-sm leading-relaxed text-[#5D5A55]">
                              {project.short_description}
                            </p>

                            {project.deliverables &&
                              project.deliverables.length > 0 && (
                                <ul className="space-y-1.5 border-t border-[#252525]/8 pt-4 text-sm text-[#252525]">
                                  {project.deliverables.map((item) => (
                                    <li
                                      key={item}
                                      className="flex items-start gap-2"
                                    >
                                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A70]" />
                                      <span>{item}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                          </div>

                          <ProjectActions project={project} />
                        </div>
                      </article>
                    </Reveal>
                  )
              )}
            </div>
          )}

          {/* PROJECT 04 — Full-Width Brand Identity & Promotions (Two Separate Client Brands) */}
          {project04 && (
            <Reveal delay={0.05}>
              <article className="group editorial-surface editorial-surface-hover overflow-hidden rounded-3xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-5 flex h-full flex-col justify-between p-7 sm:p-9 lg:order-1">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8F744C]">
                          Project 04
                        </span>
                        <StatusBadge status={project04.status} />
                      </div>

                      <div>
                        <p className="text-xs font-medium text-[#77746F]">
                          {project04.category}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-semibold text-[#252525]">
                          {project04.title}
                        </h3>
                      </div>

                      <p className="text-sm leading-relaxed text-[#5D5A55]">
                        {project04.short_description}
                      </p>

                      {project04.client_brands &&
                        project04.client_brands.length > 0 && (
                          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-1">
                            {project04.client_brands.map((brand) => (
                              <div
                                key={brand.label}
                                className="rounded-2xl border border-[#252525]/10 bg-[#FAF9F6] p-3.5"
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
                                <p className="mt-1 text-[11px] leading-relaxed text-[#77746F]">
                                  {brand.note}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}

                      {project04.deliverables &&
                        project04.deliverables.length > 0 && (
                          <ul className="space-y-1.5 border-t border-[#252525]/8 pt-4 text-sm text-[#252525]">
                            {project04.deliverables.map((item) => (
                              <li key={item} className="flex items-start gap-2">
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A70]" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                    </div>

                    <ProjectActions project={project04} />
                  </div>

                  <div className="lg:col-span-7 lg:order-2 border-t lg:border-t-0 lg:border-l border-[#252525]/8 bg-[#F1EEE8]">
                    <ProjectVisual
                      project={project04}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {/* PROJECTS 05 & 06 — Real Estate Digital Marketing & Ongoing EV Promotion */}
          {(project05 || project06) && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
              {project05 && (
                <Reveal delay={0.05} className="lg:col-span-6 flex">
                  <article className="group editorial-surface editorial-surface-hover flex w-full flex-col overflow-hidden rounded-3xl">
                    <div className="border-b border-[#252525]/8">
                      <ProjectVisual
                        project={project05}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-7">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8F744C]">
                            Project 05
                          </span>
                          <StatusBadge status={project05.status} />
                        </div>

                        <div>
                          <p className="text-xs font-medium text-[#77746F]">
                            {project05.category}
                          </p>
                          <h3 className="mt-1 font-display text-2xl font-semibold text-[#252525]">
                            {project05.title}
                          </h3>
                        </div>

                        <p className="text-sm leading-relaxed text-[#5D5A55]">
                          {project05.short_description}
                        </p>

                        {project05.deliverables &&
                          project05.deliverables.length > 0 && (
                            <ul className="space-y-1.5 border-t border-[#252525]/8 pt-4 text-sm text-[#252525]">
                              {project05.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2"
                                >
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A70]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                      </div>

                      <ProjectActions project={project05} />
                    </div>
                  </article>
                </Reveal>
              )}

              {project06 && (
                <Reveal delay={0.08} className="lg:col-span-6 flex">
                  <article className="group flex w-full flex-col overflow-hidden rounded-3xl border border-[#B69A70]/65 bg-white shadow-[0_18px_46px_-28px_rgba(37,37,37,0.2)] transition-all duration-300 hover:border-[#B69A70]">
                    <div className="border-b border-[#B69A70]/25">
                      <ProjectVisual
                        project={project06}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-7">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#8F744C]">
                            Project 06
                          </span>
                          <StatusBadge status="ongoing" />
                        </div>

                        <div>
                          <p className="text-xs font-medium text-[#77746F]">
                            {project06.category}
                          </p>
                          <h3 className="mt-1 font-display text-2xl font-semibold text-[#252525]">
                            {project06.title}
                          </h3>
                        </div>

                        <p className="text-sm leading-relaxed text-[#5D5A55]">
                          {project06.short_description}
                        </p>

                        {project06.deliverables &&
                          project06.deliverables.length > 0 && (
                            <ul className="space-y-1.5 border-t border-[#252525]/8 pt-4 text-sm text-[#252525]">
                              {project06.deliverables.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2"
                                >
                                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8F744C]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                      </div>

                      <ProjectActions project={project06} />
                    </div>
                  </article>
                </Reveal>
              )}
            </div>
          )}

          {/* PROJECT 07 / Additional Featured Projects */}
          {extraProjects.length === 1 && extraProjects[0] && (
            <Reveal delay={0.05}>
              <article className="group editorial-surface editorial-surface-hover overflow-hidden rounded-3xl">
                <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#252525]/8 bg-[#F1EEE8]">
                    <ProjectVisual
                      project={extraProjects[0]}
                      sizes="(max-width: 1024px) 100vw, 58vw"
                    />
                  </div>

                  <div className="lg:col-span-5 flex h-full flex-col justify-between p-7 sm:p-9">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8F744C]">
                          Project 07
                        </span>
                        <StatusBadge status={extraProjects[0].status} />
                      </div>

                      <div>
                        <p className="text-xs font-medium text-[#77746F]">
                          {extraProjects[0].category}
                        </p>
                        <h3 className="mt-1 font-display text-2xl font-semibold text-[#252525] sm:text-3xl">
                          {extraProjects[0].live_url ? (
                            <a
                              href={extraProjects[0].live_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 transition-colors hover:text-[#8F744C]"
                            >
                              {extraProjects[0].title}
                              <ExternalLink className="h-5 w-5 text-[#B69A70]" />
                            </a>
                          ) : (
                            extraProjects[0].title
                          )}
                        </h3>
                        {extraProjects[0].live_url && (
                          <a
                            href={extraProjects[0].live_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-medium text-[#8F744C] underline decoration-[#B69A70]/60 underline-offset-4 hover:text-[#252525]"
                          >
                            {extraProjects[0].live_url}
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>

                      <p className="text-sm leading-relaxed text-[#5D5A55]">
                        {extraProjects[0].full_description ||
                          extraProjects[0].short_description}
                      </p>

                      {extraProjects[0].deliverables &&
                        extraProjects[0].deliverables.length > 0 && (
                          <div className="rounded-2xl bg-[#FAF9F6] p-4 space-y-2">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#77746F]">
                              Work Completed by Mairaa Technologies
                            </p>
                            <ul className="space-y-1.5 text-sm text-[#252525]">
                              {extraProjects[0].deliverables.map((item) => (
                                <li key={item} className="flex items-start gap-2">
                                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B69A70]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                    </div>

                    <ProjectActions project={extraProjects[0]} />
                  </div>
                </div>
              </article>
            </Reveal>
          )}

          {extraProjects.length > 1 && (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {extraProjects.map((proj) => (
                <article
                  key={proj.id || proj.slug}
                  className="editorial-surface editorial-surface-hover flex flex-col overflow-hidden rounded-3xl"
                >
                  <div className="border-b border-[#252525]/8">
                    <ProjectVisual
                      project={proj}
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#8F744C]">
                          {proj.category}
                        </span>
                        <StatusBadge status={proj.status} />
                      </div>
                      <h3 className="mt-2 font-display text-xl font-semibold text-[#252525]">
                        {proj.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#5D5A55]">
                        {proj.short_description}
                      </p>
                    </div>
                    <ProjectActions project={proj} />
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
