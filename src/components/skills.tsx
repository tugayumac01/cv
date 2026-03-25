"use client";

import { BrainCircuit, Database, Laptop, ServerCog, Wrench } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Lang } from "@/lib/i18n";
import { SiteConfig } from "@/lib/site-config";

const icons = [ServerCog, Laptop, Database, Wrench, BrainCircuit];

type SkillsProps = {
  lang: Lang;
  config: SiteConfig;
};

export function Skills({ lang, config }: SkillsProps) {
  const copy = config.t[lang].skills;

  return (
    <section id="skills" className="section-shell">
      <SectionHeading
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
      />

      <Reveal>
        <article className="surface-card mb-5 p-6">
          <div className="mb-5 flex items-center gap-3">
            <span className="rounded-lg border border-cyan-300/30 bg-cyan-400/10 p-2">
              <ServerCog className="size-5 text-cyan-200" />
            </span>
            <h3 className="text-lg font-semibold text-white">{copy.coreTitle}</h3>
          </div>
          <ul className="flex flex-wrap gap-2.5">
            {config.coreSkills.map((skill) => (
              <li key={skill} className="skill-pill">
                {skill}
              </li>
            ))}
          </ul>
        </article>
      </Reveal>

      <p className="mb-5 text-sm font-medium uppercase tracking-[0.15em] text-zinc-300">
        {copy.additionalTitle}
      </p>

      <div className="grid gap-5 lg:grid-cols-2">
        {config.skillGroups.map((group, index) => {
          const Icon = icons[index] ?? Wrench;
          return (
            <Reveal key={group.title} delay={index * 0.06}>
              <article className="surface-card h-full p-6">
                <div className="mb-5 flex items-center gap-3">
                  <span className="rounded-lg border border-cyan-300/30 bg-cyan-400/10 p-2">
                    <Icon className="size-5 text-cyan-200" />
                  </span>
                  <h3 className="text-lg font-semibold text-white">
                    {copy.groupTitles[group.title as keyof typeof copy.groupTitles] ?? group.title}
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <li key={skill} className="skill-pill">
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
