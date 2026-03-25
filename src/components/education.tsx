"use client";

import { GraduationCap, Languages } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Lang } from "@/lib/i18n";
import { SiteConfig } from "@/lib/site-config";

type EducationProps = {
  lang: Lang;
  config: SiteConfig;
};

export function Education({ lang, config }: EducationProps) {
  const copy = config.t[lang].education;

  return (
    <section id="education" className="section-shell">
      <SectionHeading eyebrow={copy.eyebrow} title={copy.title} description={copy.description} />

      <div className="grid gap-5 lg:grid-cols-[1.3fr_0.7fr]">
        <Reveal>
          <div className="surface-card p-6">
            <h3 className="mb-6 inline-flex items-center gap-2 text-lg font-semibold text-white">
              <GraduationCap className="size-5 text-cyan-300" />
              {copy.timeline}
            </h3>

            <ol className="relative space-y-6 border-l border-white/10 pl-6">
              {config.education.map((item) => (
                <li key={item.degree} className="relative">
                  <span className="absolute -left-[31px] top-1.5 size-3 rounded-full border border-cyan-300/60 bg-[#0a1120]" />
                  <p className="text-sm text-cyan-200">{item.period}</p>
                  <h4 className="mt-1 text-base font-semibold text-white">{item.degree}</h4>
                  <p className="text-sm text-zinc-300">{item.school}</p>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="surface-card h-full p-6">
            <h3 className="mb-6 inline-flex items-center gap-2 text-lg font-semibold text-white">
              <Languages className="size-5 text-cyan-300" />
              {copy.languages}
            </h3>
            <ul className="space-y-4">
              {config.languages.map((item) => (
                <li
                  key={item.name}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm"
                >
                  <p className="font-medium text-white">{item.name}</p>
                  <p className="text-zinc-300">
                    {copy.langLevels[item.name as "Turkish" | "English"] ?? item.level}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
