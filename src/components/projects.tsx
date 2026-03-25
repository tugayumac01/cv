"use client";

import { Layers, Sparkles } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Lang } from "@/lib/i18n";
import { SiteConfig } from "@/lib/site-config";

type ProjectsProps = {
  lang: Lang;
  config: SiteConfig;
};

export function Projects({ lang, config }: ProjectsProps) {
  const copy = config.t[lang].projects;

  return (
    <section id="projects" className="section-shell">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {config.projects.map((project, index) => {
          const localized = config.projectLocale[lang][project.title];
          const type = localized?.type ?? project.type;
          const description = localized?.description ?? project.description;
          const result = localized?.result ?? project.result;

          return (
            <Reveal key={project.title} delay={index * 0.04}>
              <article className="project-card h-full">
                <div className="project-visual">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-zinc-100">
                    <Layers className="size-3.5" />
                    {type}
                  </span>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-zinc-300">{description}</p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="skill-pill">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 rounded-lg border border-cyan-300/20 bg-cyan-400/5 p-4">
                    <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-cyan-200">
                      <Sparkles className="size-3.5" />
                      {copy.resultLabel}
                    </p>
                    <p className="mt-2 text-sm leading-6 text-zinc-200">{result}</p>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.2} className="mt-6 flex justify-center">
        <article className="project-card project-more-card w-full max-w-2xl p-6 text-center">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-200">{copy.moreLabel}</p>
          <p className="mt-4 text-5xl font-semibold leading-none text-white">80+</p>
          <p className="mt-3 text-lg font-medium text-zinc-200">{copy.deliveredProjects}</p>
          <p className="mt-4 text-sm leading-6 text-zinc-300">{copy.moreDescription}</p>

          <div className="mt-6 grid gap-3 text-left sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <p className="text-2xl font-semibold text-white">2018+</p>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-zinc-300">{copy.moreStats.years}</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <p className="text-2xl font-semibold text-white">80+</p>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-zinc-300">
                {copy.deliveredProjects}
              </p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
              <p className="text-2xl font-semibold text-white">API</p>
              <p className="mt-1 text-xs uppercase tracking-[0.14em] text-zinc-300">{copy.moreStats.focus}</p>
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
